import type { HabbiesData } from '../hooks/useHabbiesStore';
import type { GoogleSheetsConfig } from './googleSheetsSync';

export interface LocalDiskPayload {
  version: number;
  savedAt: string;
  data: Partial<HabbiesData>;
  syncConfig?: Partial<GoogleSheetsConfig> | null;
}

export interface LocalDiskLoadResult {
  available: boolean;
  exists: boolean;
  filePath?: string;
  payload: LocalDiskPayload | null;
}

export interface LocalDiskSaveResult {
  ok: boolean;
  savedAt?: string;
  filePath?: string;
  error?: string;
}

const LOCAL_DB_ENDPOINT = '/api/local-db';

/**
 * Loads permanent progress stored on local hard disk (`data/habbies-db.json`)
 * when running via `npm run dev` / `npm run preview`.
 * Gracefully returns `{ available: false }` on static hosting (Cloudflare/Vercel).
 */
export async function loadFromLocalDiskDb(): Promise<LocalDiskLoadResult> {
  try {
    const res = await fetch(LOCAL_DB_ENDPOINT, {
      method: 'GET',
      cache: 'no-store',
    });
    const contentType = res.headers.get('content-type') || '';
    if (!res.ok || !contentType.includes('application/json')) {
      return { available: false, exists: false, payload: null };
    }
    const json = (await res.json()) as {
      ok?: boolean;
      exists?: boolean;
      filePath?: string;
      payload?: LocalDiskPayload | null;
    };
    if (!json.ok) {
      return { available: false, exists: false, payload: null };
    }
    return {
      available: true,
      exists: Boolean(json.exists),
      filePath: json.filePath || 'data/habbies-db.json',
      payload: json.payload ?? null,
    };
  } catch {
    return { available: false, exists: false, payload: null };
  }
}

/**
 * Saves full Habbies state + sync config atomically into `data/habbies-db.json`.
 */
export async function saveToLocalDiskDb(
  data: HabbiesData,
  syncConfig: GoogleSheetsConfig
): Promise<LocalDiskSaveResult> {
  try {
    const res = await fetch(LOCAL_DB_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ data, syncConfig }),
    });
    const contentType = res.headers.get('content-type') || '';
    if (!res.ok || !contentType.includes('application/json')) {
      return { ok: false, error: 'Local disk endpoint unavailable' };
    }
    const json = (await res.json()) as LocalDiskSaveResult;
    return json;
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : String(err),
    };
  }
}
