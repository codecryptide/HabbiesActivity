/**
 * ============================================================================
 * HABBIES — PERSONAL NOTION-STYLE DAILY ACTIVITY TRACKER
 * Real-Time Google Sheets + Google Drive Two-Way Sync Bridge (Apps Script)
 * ============================================================================
 *
 * CARA SETUP CEPAT (2 MENIT):
 * 1. Buka Google Drive Anda -> buat Google Sheets baru (misal: "Habbies Daily Tracker").
 * 2. Klik menu: Extensions -> Apps Script.
 * 3. Hapus isi editor, paste seluruh kode file ini, lalu klik Save (Ctrl+S).
 * 4. (Opsional) Ubah SECRET_TOKEN di bawah menjadi kata rahasia pribadi Anda.
 * 5. Pilih fungsi `setupHabbiesWorkbook` di toolbar atas -> klik Run (izinkan akses).
 *    Ini otomatis membuat & memformat 7 tab rapi di Google Sheets Anda!
 * 6. Klik Deploy -> New deployment -> pilih Type: Web app:
 *    - Execute as: Me
 *    - Who has access: Anyone
 *    Klik Deploy -> salin Web App URL (akhiran /exec).
 * 7. Paste Web App URL & SECRET_TOKEN ke tab "Google Drive Sync" di Web App Habbies!
 */

const SECRET_TOKEN = 'habbies-personal-2027';

const SHEET_NAMES = {
  DASHBOARD: 'Dashboard',
  DAILY_LOG: 'Daily_Log',
  MATRIX: 'Activity_Matrix',
  MOOD: 'Mood_Journal',
  RESOLUTIONS: 'Resolusi_2027',
  MASTER: 'Activities_Master',
  STATE: '_AppState_JSON',
};

/**
 * Jalankan fungsi ini SEKALI setelah paste script untuk membentuk
 * seluruh format Google Sheets di Google Drive Anda (bersih dari nol).
 */
function setupHabbiesWorkbook() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();

  // 1. Dashboard
  const dash = getOrCreateSheet_(ss, SHEET_NAMES.DASHBOARD);
  dash.clear();
  dash.setTabColor('#10B981');
  dash.getRange('A1:F1').merge()
    .setValue('🐾 HABBIES — PERSONAL DAILY ACTIVITY TRACKER (REAL-TIME GOOGLE DRIVE SYNC)')
    .setBackground('#16192C').setFontColor('#FFD23F').setFontWeight('bold').setFontSize(12)
    .setVerticalAlignment('middle');
  dash.setRowHeight(1, 36);

  dash.getRange('A3:B3').setValues([['METRIK REAL-TIME', 'NILAI OTOMATIS']])
    .setBackground('#10B981').setFontColor('#FFFFFF').setFontWeight('bold');
  dash.getRange('A4:B9').setValues([
    ['Total Aktivitas Terdaftar', '=COUNTA(Activities_Master!A2:A)'],
    ['Total Aktivitas Selesai (Semua Hari)', '=COUNTIF(Daily_Log!J2:J, TRUE)'],
    ['Total Hari Tercatat', '=IFERROR(COUNTA(UNIQUE(FILTER(Daily_Log!A2:A, Daily_Log!A2:A<>""))), 0)'],
    ['Rata-rata Penyelesaian Harian', '=IFERROR(AVERAGE(Daily_Log!K2:K), 0)'],
    ['Total Jurnal Mood', '=COUNTA(Mood_Journal!A2:A)'],
    ['Rata-rata Progres Resolusi 2027', '=IFERROR(AVERAGE(Resolusi_2027!P2:P), 0)'],
  ]);
  dash.getRange('B7').setNumberFormat('0%');
  dash.getRange('B9').setNumberFormat('0%');
  dash.getRange('A4:B9').setBorder(true, true, true, true, true, true, '#16192C', SpreadsheetApp.BorderStyle.SOLID);

  dash.getRange('D3:F3').setValues([['LEVEL KIKO', 'TOTAL SELESAI', 'LAST SYNC (WIB)']])
    .setBackground('#2563EB').setFontColor('#FFFFFF').setFontWeight('bold');
  dash.getRange('D4:F4').setValues([
    [
      '=IF(B5>=30,"LV.06 Kiko Legend",IF(B5>=20,"LV.05 Kiko Pro",IF(B5>=12,"LV.04 Kiko Ngebut",IF(B5>=6,"LV.03 Kiko Fokus",IF(B5>=2,"LV.02 Kiko Pemanasan","LV.01 Kiko Rebahan")))))',
      '=B5',
      '=IFERROR(_AppState_JSON!B2, "Belum ada sync")',
    ],
  ]);
  dash.getRange('D4:F4').setBackground('#FFF6D1').setFontWeight('bold')
    .setBorder(true, true, true, true, true, true, '#16192C', SpreadsheetApp.BorderStyle.SOLID);
  dash.autoResizeColumns(1, 6);

  // 2. Daily_Log (Save progress per daily with Notion-style value/target/unit/progress)
  const daily = getOrCreateSheet_(ss, SHEET_NAMES.DAILY_LOG);
  daily.setTabColor('#10B981');
  if (daily.getLastRow() === 0) {
    daily.appendRow([
      'Date',
      'Day_Name',
      'Activity_ID',
      'Activity_Name',
      'Tag',
      'Priority',
      'Type',
      'Achieved_Value',
      'Target_Unit',
      'Completed',
      'Progress_Pct',
      'Daily_Note',
      'Synced_At_WIB',
    ]);
    styleHeader_(daily, 13, '#16192C', '#FFFFFF');
    daily.setFrozenRows(1);
  }

  // 3. Activity_Matrix (Monthly formatted view with native checkboxes)
  const matrix = getOrCreateSheet_(ss, SHEET_NAMES.MATRIX);
  matrix.setTabColor('#2563EB');
  if (matrix.getLastRow() === 0) {
    matrix.appendRow(['Aktivitas', 'Tag', 'Tipe', 'Target/Mgg', 'Total Selesai', 'Level Kiko']);
    styleHeader_(matrix, 6, '#2563EB', '#FFFFFF');
    matrix.setFrozenRows(1);
  }

  // 4. Mood_Journal
  const mood = getOrCreateSheet_(ss, SHEET_NAMES.MOOD);
  mood.setTabColor('#A78BFA');
  if (mood.getLastRow() === 0) {
    mood.appendRow(['Date', 'Mood_ID', 'Mood_Label', 'Journal_Note', 'Synced_At_WIB']);
    styleHeader_(mood, 5, '#16192C', '#FFD23F');
    mood.setFrozenRows(1);
  }

  // 5. Resolusi_2027
  const res = getOrCreateSheet_(ss, SHEET_NAMES.RESOLUTIONS);
  res.setTabColor('#FF6B35');
  if (res.getLastRow() === 0) {
    res.appendRow([
      'ID', 'Target Resolusi', 'Kenapa Ini Penting?',
      'Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des',
      'Progress_Pct', 'Kiko_Level',
    ]);
    styleHeader_(res, 17, '#FF6B35', '#FFFFFF');
    res.setFrozenRows(1);
  }

  // 6. Activities_Master
  const master = getOrCreateSheet_(ss, SHEET_NAMES.MASTER);
  master.setTabColor('#047857');
  if (master.getLastRow() === 0) {
    master.appendRow([
      'Activity_ID',
      'Activity_Name',
      'Icon',
      'Tag',
      'Priority',
      'Type',
      'Target_Value',
      'Unit',
      'Target_Per_Week',
      'Created_At',
      'Total_Completed',
    ]);
    styleHeader_(master, 11, '#047857', '#FFFFFF');
    master.setFrozenRows(1);
  }

  // 7. _AppState_JSON
  const state = getOrCreateSheet_(ss, SHEET_NAMES.STATE);
  state.setTabColor('#64748B');
  if (state.getLastRow() === 0) {
    state.appendRow(['Key', 'Synced_At_WIB', 'Payload_JSON']);
    styleHeader_(state, 3, '#16192C', '#FFFFFF');
  }

  return {
    spreadsheetName: ss.getName(),
    spreadsheetUrl: ss.getUrl(),
  };
}

function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('🐾 Habbies Sync')
    .addItem('Format / Inisialisasi Semua Tab', 'setupHabbiesWorkbook')
    .addToUi();
}

function doGet(e) {
  try {
    const params = (e && e.parameter) || {};
    const token = params.token || '';
    const action = params.action || 'ping';

    if (SECRET_TOKEN && token !== SECRET_TOKEN) {
      return jsonResponse_({ ok: false, error: 'Token sinkronisasi tidak cocok.' });
    }

    const ss = SpreadsheetApp.getActiveSpreadsheet();

    if (action === 'ping') {
      ensureSheetsExist_(ss);
      return jsonResponse_({
        ok: true,
        message: 'Terhubung real-time ke Google Sheets di Google Drive!',
        spreadsheetName: ss.getName(),
        spreadsheetUrl: ss.getUrl(),
        serverTime: formatWibTimestamp_(new Date()),
      });
    }

    if (action === 'pull') {
      ensureSheetsExist_(ss);
      const stateSheet = ss.getSheetByName(SHEET_NAMES.STATE);
      let stateData = null;
      let updatedAt = null;
      if (stateSheet && stateSheet.getLastRow() >= 2) {
        const row = stateSheet.getRange(2, 1, 1, 3).getValues()[0];
        updatedAt = row[1];
        if (row[2]) {
          stateData = JSON.parse(row[2]);
        }
      }
      return jsonResponse_({
        ok: true,
        spreadsheetName: ss.getName(),
        spreadsheetUrl: ss.getUrl(),
        updatedAt: updatedAt,
        data: stateData,
      });
    }

    return jsonResponse_({ ok: false, error: 'Action tidak dikenal: ' + action });
  } catch (err) {
    return jsonResponse_({ ok: false, error: String(err) });
  }
}

function doPost(e) {
  try {
    const raw = (e && e.postData && e.postData.contents) || '{}';
    const body = JSON.parse(raw);

    if (SECRET_TOKEN && body.token !== SECRET_TOKEN) {
      return jsonResponse_({ ok: false, error: 'Token sinkronisasi tidak cocok.' });
    }

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    ensureSheetsExist_(ss);

    const nowDate = new Date();
    const nowIso = nowDate.toISOString();
    const nowWib = formatWibTimestamp_(nowDate);
    const action = body.action || 'syncAll';
    const payload = body.data;

    if (!payload || !Array.isArray(payload.habits)) {
      return jsonResponse_({ ok: false, error: 'Payload data Habbies tidak valid.' });
    }

    // 1. Save lossless state snapshot
    const stateSheet = ss.getSheetByName(SHEET_NAMES.STATE);
    stateSheet.getRange(2, 1, 1, 3).setValues([['habbies_state', nowWib, JSON.stringify(payload)]]);

    // 2. Write structured human-readable sheets
    writeActivitiesMaster_(ss, payload.habits);
    writeDailyLog_(ss, payload, nowWib, action === 'saveDaily' ? body.targetDate : null);
    writeActivityMatrix_(ss, payload.habits, body.targetDate || null);
    writeMoodJournal_(ss, payload.moods || {}, nowWib);
    writeResolutions_(ss, payload.resolutions || []);

    return jsonResponse_({
      ok: true,
      action: action,
      syncedAt: nowIso,
      syncedAtWib: nowWib,
      spreadsheetName: ss.getName(),
      spreadsheetUrl: ss.getUrl(),
      habitCount: payload.habits.length,
    });
  } catch (err) {
    return jsonResponse_({ ok: false, error: String(err) });
  }
}

/* ============================================================================
 * INTERNAL WRITERS & HELPERS
 * ============================================================================ */

function isActivityCompletedOnDate_(h, dateKey) {
  const val = (h.logs && h.logs[dateKey]) || 0;
  const target = h.type === 'check' ? 1 : (h.targetValue || 1);
  return Number(val) >= target;
}

function getActivityProgressRatio_(h, dateKey) {
  const val = Number((h.logs && h.logs[dateKey]) || 0);
  const target = h.type === 'check' ? 1 : Math.max(1, Number(h.targetValue || 1));
  return Math.min(1, Math.max(0, val / target));
}

function writeActivitiesMaster_(ss, habits) {
  const sheet = ss.getSheetByName(SHEET_NAMES.MASTER);
  clearDataRows_(sheet);
  if (!habits.length) return;

  const rows = habits.map(function (h) {
    const totalDone = Object.keys(h.logs || {}).filter(function (k) {
      return isActivityCompletedOnDate_(h, k);
    }).length;
    return [
      h.id,
      h.name,
      h.icon || '✨',
      h.tag || 'Umum',
      h.priority || 'Sedang',
      h.type || 'check',
      h.type === 'check' ? 1 : (h.targetValue || 1),
      h.unit || (h.type === 'duration' ? 'menit' : h.type === 'counter' ? 'kali' : 'ceklis'),
      h.targetPerWeek || 7,
      h.createdAt || '',
      totalDone,
    ];
  });
  sheet.getRange(2, 1, rows.length, 11).setValues(rows);
}

function writeDailyLog_(ss, payload, nowWib, onlyDate) {
  const sheet = ss.getSheetByName(SHEET_NAMES.DAILY_LOG);
  const habits = payload.habits || [];
  const dailyNotes = payload.dailyNotes || {};

  const dateSet = {};
  if (onlyDate) {
    dateSet[onlyDate] = true;
  } else {
    habits.forEach(function (h) {
      Object.keys(h.logs || {}).forEach(function (d) {
        if (Number(h.logs[d]) > 0) dateSet[d] = true;
      });
    });
    Object.keys(dailyNotes).forEach(function (d) {
      if (dailyNotes[d]) dateSet[d] = true;
    });
  }

  const dates = Object.keys(dateSet).sort();

  if (!onlyDate) {
    clearDataRows_(sheet);
  } else if (sheet.getLastRow() >= 2) {
    const existing = sheet.getRange(2, 1, sheet.getLastRow() - 1, 13).getValues();
    const kept = existing.filter(function (r) { return String(r[0]) !== String(onlyDate); });
    clearDataRows_(sheet);
    if (kept.length) {
      sheet.getRange(2, 1, kept.length, 13).setValues(kept);
    }
  }

  const newRows = [];
  const dayNames = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];

  dates.forEach(function (dateKey) {
    const note = dailyNotes[dateKey] || '';
    const dObj = new Date(dateKey + 'T00:00:00');
    const dayName = isNaN(dObj.getTime()) ? '' : dayNames[dObj.getDay()];

    habits.forEach(function (h) {
      const achieved = Number((h.logs && h.logs[dateKey]) || 0);
      const target = h.type === 'check' ? 1 : (h.targetValue || 1);
      const unit = h.unit || (h.type === 'duration' ? 'menit' : h.type === 'counter' ? 'kali' : 'ceklis');
      const completed = achieved >= target;
      const ratio = getActivityProgressRatio_(h, dateKey);

      newRows.push([
        dateKey,
        dayName,
        h.id,
        (h.icon || '✨') + ' ' + h.name,
        h.tag || 'Umum',
        h.priority || 'Sedang',
        h.type || 'check',
        achieved,
        target + ' ' + unit,
        completed,
        ratio,
        note,
        nowWib,
      ]);
    });
  });

  if (newRows.length) {
    const startRow = sheet.getLastRow() + 1;
    sheet.getRange(startRow, 1, newRows.length, 13).setValues(newRows);
    sheet.getRange(startRow, 10, newRows.length, 1).insertCheckboxes();
    sheet.getRange(startRow, 11, newRows.length, 1).setNumberFormat('0%');
  }
}

function writeActivityMatrix_(ss, habits, referenceDate) {
  const sheet = ss.getSheetByName(SHEET_NAMES.MATRIX);
  sheet.clear();

  const ref = referenceDate ? new Date(referenceDate + 'T00:00:00') : new Date();
  const year = ref.getFullYear();
  const month = ref.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const monthLabel = year + '-' + String(month + 1).padStart(2, '0');

  const header = ['Aktivitas (' + monthLabel + ')', 'Tag', 'Tipe', 'Target/Mgg', 'Total', 'Level Kiko'];
  for (var d = 1; d <= daysInMonth; d++) {
    header.push(String(d));
  }

  sheet.getRange(1, 1, 1, header.length).setValues([header]);
  styleHeader_(sheet, header.length, '#2563EB', '#FFFFFF');
  sheet.setFrozenRows(1);
  sheet.setFrozenColumns(6);

  if (!habits.length) return;

  const rows = habits.map(function (h) {
    let monthTotal = 0;
    const dayVals = [];
    for (var day = 1; day <= daysInMonth; day++) {
      const key = year + '-' + String(month + 1).padStart(2, '0') + '-' + String(day).padStart(2, '0');
      const done = isActivityCompletedOnDate_(h, key);
      if (done) monthTotal++;
      dayVals.push(done);
    }
    const allTotal = Object.keys(h.logs || {}).filter(function (k) {
      return isActivityCompletedOnDate_(h, k);
    }).length;
    return [
      (h.icon || '✨') + ' ' + h.name,
      h.tag || 'Umum',
      h.type || 'check',
      h.targetPerWeek || 7,
      monthTotal,
      getKikoLevelLabel_(allTotal),
    ].concat(dayVals);
  });

  sheet.getRange(2, 1, rows.length, header.length).setValues(rows);
  sheet.getRange(2, 7, rows.length, daysInMonth).insertCheckboxes();
  sheet.setColumnWidths(7, daysInMonth, 28);
}

function writeMoodJournal_(ss, moods, nowWib) {
  const sheet = ss.getSheetByName(SHEET_NAMES.MOOD);
  clearDataRows_(sheet);
  const moodLabels = {
    'luar-biasa': 'Gaspol',
    senang: 'Happy',
    biasa: 'Santai',
    kurang: 'Lowbat',
    sedih: 'Mellow',
  };
  const keys = Object.keys(moods).sort();
  if (!keys.length) return;

  const rows = keys.map(function (dateKey) {
    const entry = moods[dateKey];
    return [
      dateKey,
      entry.mood || 'senang',
      moodLabels[entry.mood] || entry.mood,
      entry.note || '',
      nowWib,
    ];
  });
  sheet.getRange(2, 1, rows.length, 5).setValues(rows);
}

function writeResolutions_(ss, resolutions) {
  const sheet = ss.getSheetByName(SHEET_NAMES.RESOLUTIONS);
  clearDataRows_(sheet);
  if (!resolutions.length) return;

  const rows = resolutions.map(function (r) {
    const months = Array.isArray(r.months) && r.months.length === 12 ? r.months : Array(12).fill(false);
    const doneCount = months.filter(Boolean).length;
    const pct = doneCount / 12;
    return [r.id, r.title, r.why || ''].concat(months).concat([pct, getKikoLevelLabel_(doneCount * 2)]);
  });

  sheet.getRange(2, 1, rows.length, 17).setValues(rows);
  sheet.getRange(2, 4, rows.length, 12).insertCheckboxes();
  sheet.getRange(2, 16, rows.length, 1).setNumberFormat('0%');
}

function formatWibTimestamp_(date) {
  return Utilities.formatDate(date, 'Asia/Jakarta', 'yyyy-MM-dd HH:mm:ss') + ' WIB';
}

function getKikoLevelLabel_(checks) {
  if (checks >= 15) return 'LV.06 Kiko Legend';
  if (checks >= 10) return 'LV.05 Kiko Pro';
  if (checks >= 6) return 'LV.04 Kiko Ngebut';
  if (checks >= 3) return 'LV.03 Kiko Fokus';
  if (checks >= 1) return 'LV.02 Kiko Pemanasan';
  return 'LV.01 Kiko Rebahan';
}

function getOrCreateSheet_(ss, name) {
  return ss.getSheetByName(name) || ss.insertSheet(name);
}

function ensureSheetsExist_(ss) {
  if (!ss.getSheetByName(SHEET_NAMES.STATE) || !ss.getSheetByName(SHEET_NAMES.DAILY_LOG)) {
    setupHabbiesWorkbook();
  }
}

function clearDataRows_(sheet) {
  if (sheet.getLastRow() > 1) {
    sheet.getRange(2, 1, sheet.getLastRow() - 1, sheet.getMaxColumns()).clearContent().removeCheckboxes();
  }
}

function styleHeader_(sheet, numCols, bg, fg) {
  sheet.getRange(1, 1, 1, numCols)
    .setBackground(bg)
    .setFontColor(fg)
    .setFontWeight('bold')
    .setVerticalAlignment('middle');
  sheet.setRowHeight(1, 30);
}

function jsonResponse_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
