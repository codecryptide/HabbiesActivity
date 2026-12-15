import React, { useRef, useState } from 'react';
import {
  Check,
  Cloud,
  CloudOff,
  Copy,
  Download,
  ExternalLink,
  FileCode2,
  FileSpreadsheet,
  RefreshCw,
  RotateCcw,
  ShieldCheck,
  Upload,
  UploadCloud,
  DownloadCloud,
} from 'lucide-react';
import appsScriptCode from '../../../google-apps-script/Code.gs?raw';
import { GoogleSheetsConfig } from '../../services/googleSheetsSync';
import { SyncStatus } from '../../hooks/useHabbiesStore';

interface GoogleSheetsSyncPanelProps {
  syncConfig: GoogleSheetsConfig;
  setSyncConfig: React.Dispatch<React.SetStateAction<GoogleSheetsConfig>>;
  syncStatus: SyncStatus;
  syncMessage: string;
  isSheetsConnected: boolean;
  onTestConnect: (url: string, token: string) => Promise<{ ok: boolean }>;
  onSyncAll: () => Promise<boolean>;
  onPull: () => Promise<boolean>;
  onExportWorkbook: () => void;
  onExportCsv: () => void;
  onExportJson: () => void;
  onImportJson: (raw: string) => boolean;
  onResetDemo: () => void;
}

export const GoogleSheetsSyncPanel: React.FC<GoogleSheetsSyncPanelProps> = ({
  syncConfig,
  setSyncConfig,
  syncStatus,
  syncMessage,
  isSheetsConnected,
  onTestConnect,
  onSyncAll,
  onPull,
  onExportWorkbook,
  onExportCsv,
  onExportJson,
  onImportJson,
  onResetDemo,
}) => {
  const [urlInput, setUrlInput] = useState(syncConfig.webAppUrl);
  const [tokenInput, setTokenInput] = useState(syncConfig.secretToken);
  const [copiedScript, setCopiedScript] = useState(false);
  const [showScriptPreview, setShowScriptPreview] = useState(false);
  const [backupNotice, setBackupNotice] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleCopyScript = async () => {
    try {
      await navigator.clipboard.writeText(appsScriptCode);
      setCopiedScript(true);
      setTimeout(() => setCopiedScript(false), 2500);
    } catch {
      setShowScriptPreview(true);
    }
  };

  const handleDownloadScript = () => {
    const blob = new Blob([appsScriptCode], { type: 'text/plain;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Habbies-Code.gs';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleConnectSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onTestConnect(urlInput, tokenInput);
  };

  const handleDisconnect = () => {
    setUrlInput('');
    setSyncConfig((prev) => ({
      ...prev,
      webAppUrl: '',
      spreadsheetName: undefined,
      spreadsheetUrl: undefined,
      lastSyncedAt: undefined,
    }));
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const ok = onImportJson(String(reader.result || ''));
      setBackupNotice(
        ok
          ? 'Backup JSON berhasil dipulihkan!'
          : 'File JSON tidak valid. Pastikan memakai file hasil backup Habbies.'
      );
      setTimeout(() => setBackupNotice(null), 3500);
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="space-y-6">
      {/* Live Status Banner */}
      <div
        className={`sticker-card p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 ${
          isSheetsConnected ? 'bg-matcha-soft' : 'bg-butter-soft'
        }`}
      >
        <div className="flex items-start gap-3.5">
          <div
            className={`w-12 h-12 rounded-2xl border-2 border-ink flex items-center justify-center shrink-0 ${
              isSheetsConnected ? 'bg-matcha text-white' : 'bg-butter text-ink'
            }`}
          >
            {isSheetsConnected ? <Cloud className="w-6 h-6" /> : <CloudOff className="w-6 h-6" />}
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-mono text-xs font-bold bg-white border-2 border-ink px-2.5 py-0.5 rounded-lg">
                {isSheetsConnected ? '✓ TERHUBUNG KE GOOGLE DRIVE' : 'MODE LOKAL (OFFLINE READY)'}
              </span>
              {syncConfig.lastSyncedAt && (
                <span className="font-mono text-[11px] font-bold text-slateink">
                  Sync terakhir:{' '}
                  {new Date(syncConfig.lastSyncedAt).toLocaleString('id-ID', {
                    day: '2-digit',
                    month: 'short',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </span>
              )}
            </div>
            <h2 className="mt-1.5 font-display font-extrabold text-xl sm:text-2xl text-ink">
              {isSheetsConnected
                ? syncConfig.spreadsheetName || 'Google Sheets Pribadi Terhubung'
                : 'Hubungkan ke Google Sheets di Google Drive Pribadimu'}
            </h2>
            <p className="text-xs sm:text-sm font-semibold text-slateink mt-0.5">
              {syncMessage ||
                'Simpan progress harianmu langsung ke Google Sheets pribadi (otomatis membentuk 7 tab terformat rapi) — gratis & 100% milikmu.'}
            </p>
          </div>
        </div>

        {syncConfig.spreadsheetUrl && (
          <a
            href={syncConfig.spreadsheetUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="pop-btn pop-btn-cobalt px-4 py-2.5 text-xs sm:text-sm inline-flex items-center justify-center gap-1.5 shrink-0"
          >
            <FileSpreadsheet className="w-4 h-4" />
            <span>Buka di Google Sheets</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        )}
      </div>

      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Left: Connection Form & Two-Way Sync Actions (6 cols) */}
        <div className="lg:col-span-6 space-y-6">
          <form onSubmit={handleConnectSubmit} className="sticker-card p-6 bg-white space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-display font-extrabold text-xl text-ink">
                Koneksi Google Apps Script
              </h3>
              <span className="inline-flex items-center gap-1 font-mono text-[10px] font-bold bg-cobalt-soft border border-ink px-2 py-0.5 rounded">
                <ShieldCheck className="w-3 h-3 text-cobalt" /> PRIVAT
              </span>
            </div>

            <div>
              <label className="block font-mono text-[11px] font-bold text-slateink mb-1">
                GOOGLE APPS SCRIPT WEB APP URL (AKHIRAN /exec)
              </label>
              <input
                type="url"
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
                placeholder="https://script.google.com/macros/s/AKfycb.../exec"
                className="w-full rounded-xl border-2 border-ink bg-paper px-3.5 py-2.5 text-xs sm:text-sm font-mono font-bold text-ink focus:outline-none focus:bg-butter-soft"
              />
            </div>

            <div>
              <label className="block font-mono text-[11px] font-bold text-slateink mb-1">
                PERSONAL SYNC TOKEN (HARUS SAMA DENGAN SECRET_TOKEN DI Code.gs)
              </label>
              <input
                type="text"
                value={tokenInput}
                onChange={(e) => setTokenInput(e.target.value)}
                placeholder="habbies-personal-2027"
                className="w-full rounded-xl border-2 border-ink bg-paper px-3.5 py-2.5 text-xs sm:text-sm font-mono font-bold text-ink focus:outline-none focus:bg-butter-soft"
              />
            </div>

            <label className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-paper border-2 border-ink cursor-pointer">
              <div>
                <div className="font-bold text-sm text-ink">Auto-Sync Otomatis ke Google Sheets</div>
                <div className="text-xs font-semibold text-slateink">
                  Otomatis kirim progress harian 2 detik setelah kamu centang habit atau simpan mood.
                </div>
              </div>
              <input
                type="checkbox"
                checked={syncConfig.autoSync}
                onChange={(e) =>
                  setSyncConfig((prev) => ({ ...prev, autoSync: e.target.checked }))
                }
                className="w-5 h-5 accent-[#10B981] shrink-0"
              />
            </label>

            <div className="flex flex-wrap gap-2.5 pt-1">
              <button
                type="submit"
                disabled={syncStatus === 'syncing'}
                className="pop-btn pop-btn-cobalt flex-1 py-2.5 px-4 text-sm inline-flex items-center justify-center gap-2 disabled:opacity-60"
              >
                <RefreshCw className={`w-4 h-4 ${syncStatus === 'syncing' ? 'animate-spin' : ''}`} />
                <span>{syncStatus === 'syncing' ? 'Menghubungkan...' : 'Test & Hubungkan'}</span>
              </button>

              {isSheetsConnected && (
                <button
                  type="button"
                  onClick={handleDisconnect}
                  className="pop-btn pop-btn-white py-2.5 px-4 text-xs"
                >
                  Putuskan
                </button>
              )}
            </div>

            {/* Manual Push / Pull Two-Way Sync */}
            <div className="pt-4 border-t-2 border-dashed border-ink/20 grid sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                disabled={!isSheetsConnected || syncStatus === 'syncing'}
                onClick={onSyncAll}
                className="pop-btn pop-btn-matcha py-2.5 px-3.5 text-xs sm:text-sm inline-flex items-center justify-center gap-1.5 disabled:opacity-50"
              >
                <UploadCloud className="w-4 h-4" />
                <span>Push Semua ke Sheets</span>
              </button>
              <button
                type="button"
                disabled={!isSheetsConnected || syncStatus === 'syncing'}
                onClick={onPull}
                className="pop-btn pop-btn-butter py-2.5 px-3.5 text-xs sm:text-sm inline-flex items-center justify-center gap-1.5 disabled:opacity-50"
              >
                <DownloadCloud className="w-4 h-4" />
                <span>Pull Data dari Sheets</span>
              </button>
            </div>
          </form>

          {/* Local Export / Multi-Sheet Workbook / Backup */}
          <div className="sticker-card p-6 bg-white">
            <h3 className="font-display font-extrabold text-xl text-ink">
              Export Multi-Tab Workbook &amp; Backup Lokal
            </h3>
            <p className="mt-1 text-xs sm:text-sm font-semibold text-slateink">
              Unduh file workbook multi-tab siap upload langsung ke Google Drive, CSV 30 hari, atau
              backup penuh JSON.
            </p>

            {backupNotice && (
              <div className="mt-3 p-3 rounded-xl bg-matcha-soft border-2 border-ink text-xs font-extrabold text-ink">
                {backupNotice}
              </div>
            )}

            <div className="mt-4 flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={onExportWorkbook}
                className="pop-btn pop-btn-matcha px-4 py-2.5 text-xs sm:text-sm inline-flex items-center gap-1.5"
              >
                <FileSpreadsheet className="w-4 h-4" />
                <span>Download Workbook (.xls)</span>
              </button>

              <button
                type="button"
                onClick={onExportCsv}
                className="pop-btn pop-btn-white px-4 py-2.5 text-xs sm:text-sm inline-flex items-center gap-1.5"
              >
                <Download className="w-4 h-4" />
                <span>Export CSV 30 Hari</span>
              </button>

              <button
                type="button"
                onClick={onExportJson}
                className="pop-btn pop-btn-white px-4 py-2.5 text-xs sm:text-sm inline-flex items-center gap-1.5"
              >
                <Download className="w-4 h-4" />
                <span>Backup JSON</span>
              </button>

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="pop-btn pop-btn-white px-4 py-2.5 text-xs sm:text-sm inline-flex items-center gap-1.5"
              >
                <Upload className="w-4 h-4" />
                <span>Restore JSON</span>
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="application/json"
                onChange={handleImportFile}
                className="hidden"
              />

              <button
                type="button"
                onClick={onResetDemo}
                className="px-3.5 py-2.5 rounded-xl border-2 border-ink/30 text-xs font-bold text-slateink hover:text-tangerine-deep hover:border-ink inline-flex items-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Data</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right: 4-Step Setup Wizard + 1-Click Copy Code.gs (6 cols) */}
        <div className="lg:col-span-6 sticker-card p-6 bg-white space-y-5">
          <div>
            <span className="inline-flex font-mono text-[11px] font-bold bg-butter border-2 border-ink px-2.5 py-0.5 rounded-lg">
              🚀 SETUP 2 MENIT · GRATIS SELAMANYA
            </span>
            <h3 className="mt-2 font-display font-extrabold text-xl sm:text-2xl text-ink">
              Cara Menghubungkan ke Google Drive Anda
            </h3>
          </div>

          <ol className="space-y-3 text-xs sm:text-sm font-semibold text-slateink">
            <li className="flex gap-3 p-3 rounded-xl bg-paper border-2 border-ink/15">
              <span className="font-mono font-bold bg-ink text-butter w-6 h-6 rounded-lg flex items-center justify-center shrink-0">
                1
              </span>
              <div>
                <strong className="text-ink">Buat Google Sheets baru di Google Drive</strong> Anda
                (misal beri nama <em>Habbies Daily Tracker</em>), lalu klik menu{' '}
                <strong className="text-ink">Extensions → Apps Script</strong>.
              </div>
            </li>
            <li className="flex gap-3 p-3 rounded-xl bg-paper border-2 border-ink/15">
              <span className="font-mono font-bold bg-ink text-butter w-6 h-6 rounded-lg flex items-center justify-center shrink-0">
                2
              </span>
              <div>
                <strong className="text-ink">Salin kode `Code.gs` di bawah</strong>, paste menggantikan
                isi editor Apps Script, lalu tekan <strong className="text-ink">Save (Ctrl+S)</strong>.
              </div>
            </li>
            <li className="flex gap-3 p-3 rounded-xl bg-paper border-2 border-ink/15">
              <span className="font-mono font-bold bg-ink text-butter w-6 h-6 rounded-lg flex items-center justify-center shrink-0">
                3
              </span>
              <div>
                Pilih fungsi <code className="font-mono bg-butter-soft px-1.5 py-0.5 rounded text-ink">setupHabbiesWorkbook</code> di toolbar atas → klik{' '}
                <strong className="text-ink">Run</strong> untuk otomatis membuat &amp; memformat{' '}
                <strong className="text-ink">7 tab siap pakai</strong> di Google Sheets Anda.
              </div>
            </li>
            <li className="flex gap-3 p-3 rounded-xl bg-paper border-2 border-ink/15">
              <span className="font-mono font-bold bg-ink text-butter w-6 h-6 rounded-lg flex items-center justify-center shrink-0">
                4
              </span>
              <div>
                Klik <strong className="text-ink">Deploy → New deployment → Web app</strong> (Execute as:{' '}
                <em>Me</em>, Who has access: <em>Anyone</em>) → salin URL berakhiran{' '}
                <code className="font-mono bg-matcha-soft px-1.5 py-0.5 rounded text-ink">/exec</code>{' '}
                lalu paste ke form sebelah kiri!
              </div>
            </li>
          </ol>

          {/* 7 Auto-Created Sheet Tabs Summary */}
          <div className="p-3.5 rounded-xl bg-cobalt-soft/60 border-2 border-ink">
            <div className="font-mono text-[11px] font-bold text-ink mb-2">
              7 TAB OTOMATIS YANG DIBUAT DI GOOGLE DRIVE ANDA:
            </div>
            <div className="flex flex-wrap gap-1.5 font-mono text-[11px] font-bold">
              {[
                'Dashboard',
                'Daily_Log',
                'Habit_Matrix',
                'Mood_Journal',
                'Resolusi_2027',
                'Habits_Master',
                '_AppState_JSON',
              ].map((tab) => (
                <span
                  key={tab}
                  className="bg-white border border-ink px-2 py-0.5 rounded-md text-ink"
                >
                  {tab}
                </span>
              ))}
            </div>
          </div>

          {/* 1-Click Copy / Download Code.gs */}
          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={handleCopyScript}
              className="pop-btn pop-btn-tangerine flex-1 py-2.5 px-4 text-xs sm:text-sm inline-flex items-center justify-center gap-1.5"
            >
              {copiedScript ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              <span>{copiedScript ? 'Code.gs Disalin!' : 'Salin Kode Code.gs (1-Klik)'}</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadScript}
              className="pop-btn pop-btn-white py-2.5 px-4 text-xs sm:text-sm inline-flex items-center gap-1.5"
            >
              <FileCode2 className="w-4 h-4" />
              <span>Download .gs</span>
            </button>

            <button
              type="button"
              onClick={() => setShowScriptPreview((v) => !v)}
              className="px-3 py-2 rounded-xl border-2 border-ink/30 text-xs font-bold text-slateink hover:border-ink"
            >
              {showScriptPreview ? 'Tutup Kode' : 'Lihat Kode'}
            </button>
          </div>

          {showScriptPreview && (
            <pre className="max-h-72 overflow-auto rounded-xl bg-ink text-matcha-soft p-4 text-[11px] font-mono leading-relaxed border-2 border-ink">
              {appsScriptCode}
            </pre>
          )}
        </div>
      </div>
    </div>
  );
};
