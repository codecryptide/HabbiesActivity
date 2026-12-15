import { HabbiesData } from '../hooks/useHabbiesStore';

export interface GoogleSheetsConfig {
  webAppUrl: string;
  secretToken: string;
  autoSync: boolean;
  spreadsheetName?: string;
  spreadsheetUrl?: string;
  lastSyncedAt?: string;
}

export interface SyncResponse {
  ok: boolean;
  message?: string;
  error?: string;
  syncedAt?: string;
  spreadsheetName?: string;
  spreadsheetUrl?: string;
  data?: HabbiesData | null;
}

const SYNC_CONFIG_KEY = 'habbies_gsheets_sync_config_v1';

export function loadGoogleSheetsConfig(): GoogleSheetsConfig {
  try {
    const raw = localStorage.getItem(SYNC_CONFIG_KEY);
    if (!raw) {
      return {
        webAppUrl: '',
        secretToken: 'habbies-personal-2027',
        autoSync: true,
      };
    }
    const parsed = JSON.parse(raw) as Partial<GoogleSheetsConfig>;
    return {
      webAppUrl: parsed.webAppUrl || '',
      secretToken: parsed.secretToken ?? 'habbies-personal-2027',
      autoSync: parsed.autoSync ?? true,
      spreadsheetName: parsed.spreadsheetName,
      spreadsheetUrl: parsed.spreadsheetUrl,
      lastSyncedAt: parsed.lastSyncedAt,
    };
  } catch {
    return {
      webAppUrl: '',
      secretToken: 'habbies-personal-2027',
      autoSync: true,
    };
  }
}

export function saveGoogleSheetsConfig(cfg: GoogleSheetsConfig): void {
  try {
    localStorage.setItem(SYNC_CONFIG_KEY, JSON.stringify(cfg));
  } catch {
    // ignore
  }
}

export function isValidAppsScriptUrl(url: string): boolean {
  const trimmed = url.trim();
  return /^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec(\?.*)?$/.test(trimmed);
}

/**
 * Ping the user's Google Apps Script Web App to verify live connection to Google Drive / Sheets.
 */
export async function pingGoogleSheets(
  webAppUrl: string,
  secretToken: string
): Promise<SyncResponse> {
  if (!isValidAppsScriptUrl(webAppUrl)) {
    return {
      ok: false,
      error: 'URL tidak valid. Pastikan memakai Web App URL Google Apps Script yang berakhiran /exec.',
    };
  }

  try {
    const url = new URL(webAppUrl.trim());
    url.searchParams.set('action', 'ping');
    url.searchParams.set('token', secretToken.trim());

    const res = await fetch(url.toString(), { method: 'GET', redirect: 'follow' });
    const json = (await res.json()) as SyncResponse;
    return json;
  } catch (err) {
    return {
      ok: false,
      error: `Gagal terhubung ke Google Sheets: ${err instanceof Error ? err.message : String(err)}`,
    };
  }
}

/**
 * Push a specific daily snapshot OR full workbook state to Google Sheets via CORS-safe text/plain POST.
 */
export async function pushToGoogleSheets(
  webAppUrl: string,
  secretToken: string,
  data: HabbiesData,
  action: 'saveDaily' | 'syncAll',
  targetDate?: string
): Promise<SyncResponse> {
  if (!isValidAppsScriptUrl(webAppUrl)) {
    return {
      ok: false,
      error: 'URL Google Apps Script belum diatur atau formatnya salah.',
    };
  }

  try {
    const res = await fetch(webAppUrl.trim(), {
      method: 'POST',
      redirect: 'follow',
      headers: {
        // Using text/plain avoids CORS preflight OPTIONS which Google Apps Script rejects
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body: JSON.stringify({
        token: secretToken.trim(),
        action,
        targetDate,
        data,
      }),
    });

    const json = (await res.json()) as SyncResponse;
    return json;
  } catch (err) {
    return {
      ok: false,
      error: `Gagal menyimpan ke Google Sheets: ${err instanceof Error ? err.message : String(err)}`,
    };
  }
}

/**
 * Pull full Habbies state stored in the user's Google Drive Spreadsheet (_AppState_JSON tab).
 */
export async function pullFromGoogleSheets(
  webAppUrl: string,
  secretToken: string
): Promise<SyncResponse> {
  if (!isValidAppsScriptUrl(webAppUrl)) {
    return {
      ok: false,
      error: 'URL Google Apps Script belum diatur.',
    };
  }

  try {
    const url = new URL(webAppUrl.trim());
    url.searchParams.set('action', 'pull');
    url.searchParams.set('token', secretToken.trim());

    const res = await fetch(url.toString(), { method: 'GET', redirect: 'follow' });
    const json = (await res.json()) as SyncResponse;
    return json;
  } catch (err) {
    return {
      ok: false,
      error: `Gagal mengambil data dari Google Sheets: ${err instanceof Error ? err.message : String(err)}`,
    };
  }
}

/**
 * Generates a ready-to-upload multi-sheet SpreadsheetML (.xls) workbook compatible with
 * Google Drive / Google Sheets (contains Habits, Daily_Log, Mood_Journal, and Resolusi_2027).
 */
export function downloadFullSpreadsheetWorkbook(data: HabbiesData, dateKey: string): void {
  const esc = (val: unknown) =>
    String(val ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  const cell = (val: unknown, type: 'String' | 'Number' = 'String') =>
    `<Cell><Data ss:Type="${type}">${esc(val)}</Data></Cell>`;

  // Collect all dates
  const dateSet = new Set<string>();
  data.habits.forEach((h) => {
    Object.keys(h.logs).forEach((d) => {
      if (h.logs[d]) dateSet.add(d);
    });
  });
  Object.keys(data.dailyNotes || {}).forEach((d) => dateSet.add(d));
  const sortedDates = Array.from(dateSet).sort();

  const dailyRowsXml = sortedDates
    .flatMap((d) => {
      const doneCount = data.habits.filter((h) => h.logs[d]).length;
      const pct = data.habits.length > 0 ? Math.round((doneCount / data.habits.length) * 100) : 0;
      const note = data.dailyNotes?.[d] || '';
      return data.habits.map(
        (h) =>
          `<Row>${cell(d)}${cell(h.name)}${cell(h.category)}${cell(h.icon)}${cell(
            h.logs[d] ? 'TRUE' : 'FALSE'
          )}${cell(pct, 'Number')}${cell(note)}</Row>`
      );
    })
    .join('');

  const masterRowsXml = data.habits
    .map((h) => {
      const total = Object.values(h.logs).filter(Boolean).length;
      return `<Row>${cell(h.name)}${cell(h.icon)}${cell(h.category)}${cell(
        h.targetPerWeek || 7,
        'Number'
      )}${cell(total, 'Number')}${cell(h.createdAt)}</Row>`;
    })
    .join('');

  const moodRowsXml = Object.entries(data.moods)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(
      ([d, entry]) =>
        `<Row>${cell(d)}${cell(entry.mood)}${cell(entry.note || '')}</Row>`
    )
    .join('');

  const resRowsXml = data.resolutions
    .map((r) => {
      const done = r.months.filter(Boolean).length;
      const pct = Math.round((done / 12) * 100);
      return `<Row>${cell(r.title)}${cell(r.why)}${r.months
        .map((m) => cell(m ? 'TRUE' : 'FALSE'))
        .join('')}${cell(pct, 'Number')}</Row>`;
    })
    .join('');

  const xml = `<?xml version="1.0"?>
<?mso-application progid="Excel.Sheet"?>
<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet"
 xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">
 <Worksheet ss:Name="Daily_Log">
  <Table>
   <Row>${cell('Date')}${cell('Habit_Name')}${cell('Category')}${cell('Icon')}${cell('Done')}${cell('Daily_Completion_Pct')}${cell('Daily_Note')}</Row>
   ${dailyRowsXml}
  </Table>
 </Worksheet>
 <Worksheet ss:Name="Habits_Master">
  <Table>
   <Row>${cell('Habit_Name')}${cell('Icon')}${cell('Category')}${cell('Target_Per_Week')}${cell('Total_Checks')}${cell('Created_At')}</Row>
   ${masterRowsXml}
  </Table>
 </Worksheet>
 <Worksheet ss:Name="Mood_Journal">
  <Table>
   <Row>${cell('Date')}${cell('Mood')}${cell('Journal_Note')}</Row>
   ${moodRowsXml}
  </Table>
 </Worksheet>
 <Worksheet ss:Name="Resolusi_2027">
  <Table>
   <Row>${cell('Target')}${cell('Kenapa Penting')}${cell('Jan')}${cell('Feb')}${cell('Mar')}${cell('Apr')}${cell('Mei')}${cell('Jun')}${cell('Jul')}${cell('Agu')}${cell('Sep')}${cell('Okt')}${cell('Nov')}${cell('Des')}${cell('Progress_Pct')}</Row>
   ${resRowsXml}
  </Table>
 </Worksheet>
</Workbook>`;

  const blob = new Blob([xml], { type: 'application/vnd.ms-excel;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `Habbies-GoogleSheets-Workbook-${dateKey}.xls`;
  a.click();
  URL.revokeObjectURL(url);
}
