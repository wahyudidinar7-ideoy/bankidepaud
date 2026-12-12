import React, { useRef, useState } from 'react';
import { Check, Copy, Download, FileDown, Upload } from 'lucide-react';
import { LOOSE_PARTS_GUIDE } from '../data/activities';
import { PlayActivity } from '../types/paud';
import {
  exportActivitiesToCSV,
  formatActivitiesToSikurCSV,
  parseSikurCSV,
} from '../utils/exporters';

interface LoosePartsGuideViewProps {
  allActivities: PlayActivity[];
  onImportActivities: (activities: PlayActivity[]) => void;
}

export const LoosePartsGuideView: React.FC<LoosePartsGuideViewProps> = ({
  allActivities,
  onImportActivities,
}) => {
  const [copiedJson, setCopiedJson] = useState(false);
  const [copiedCsv, setCopiedCsv] = useState(false);
  const [importError, setImportError] = useState('');
  const [importSuccess, setImportSuccess] = useState('');
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const copyText = async (payload: string, kind: 'json' | 'csv') => {
    try {
      await navigator.clipboard.writeText(payload);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = payload;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    if (kind === 'json') {
      setCopiedJson(true);
      window.setTimeout(() => setCopiedJson(false), 2000);
    } else {
      setCopiedCsv(true);
      window.setTimeout(() => setCopiedCsv(false), 2000);
    }
  };

  const handleDownloadJson = () => {
    const blob = new Blob([JSON.stringify(allActivities, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'sikur-v2-bank-ide-paud.json';
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const handleFileImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setImportError('');
    setImportSuccess('');
    try {
      const text = await file.text();
      const parsed = parseSikurCSV(text);
      if (parsed.length === 0) {
        setImportError(
          'Tidak ditemukan baris kegiatan yang valid. Pastikan kolom CSV sesuai format SIKUR v2.'
        );
        return;
      }
      onImportActivities(parsed);
      setImportSuccess(
        `Berhasil mengimpor ${parsed.length} kegiatan dari "${file.name}".`
      );
    } catch {
      setImportError('Gagal membaca berkas CSV. Pastikan format berkas UTF-8 valid.');
    }
  };

  return (
    <div className="space-y-8">
      <div className="border-b border-slate-200 pb-6">
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
          Panduan Loose Parts &amp; Integrasi SIKUR v2
        </h1>
        <p className="mt-1.5 text-sm text-slate-600 max-w-3xl">
          Referensi 7 kategori bahan lepasan (loose parts) ramah anak, standar keamanan berdasarkan kelompok usia, serta ekspor CSV &amp; JSON siap impor untuk aplikasi sikur-v2.vercel.app.
        </p>
      </div>

      {/* 7 Kategori Loose Parts Table */}
      <section className="rounded-xl border border-slate-200 bg-white overflow-hidden">
        <div className="border-b border-slate-200 px-6 py-4">
          <h2 className="font-display text-lg font-semibold text-slate-900">
            7 Kategori Bahan Main Loose Parts PAUD
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-700">
              <tr>
                <th className="py-3 px-5">Kategori</th>
                <th className="py-3 px-5">Contoh Bahan Lokal</th>
                <th className="py-3 px-5">Manfaat Perkembangan</th>
                <th className="py-3 px-5">Catatan Keamanan Usia Dini</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
              {LOOSE_PARTS_GUIDE.map((row) => (
                <tr key={row.kategori} className="align-top hover:bg-slate-50/60">
                  <td className="py-3.5 px-5 font-semibold text-emerald-800 whitespace-nowrap">
                    {row.kategori}
                  </td>
                  <td className="py-3.5 px-5 text-slate-700 leading-relaxed">{row.contohBahan}</td>
                  <td className="py-3.5 px-5 text-slate-700 leading-relaxed">{row.manfaatUtama}</td>
                  <td className="py-3.5 px-5 text-slate-600 leading-relaxed">{row.catatanKeamanan}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 3 Elemen Capaian Pembelajaran */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h3 className="font-display text-base font-semibold text-slate-900">
            01. Nilai Agama &amp; Budi Pekerti
          </h3>
          <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-600">
            Anak mengenal ciptaan Tuhan (air, tanaman, hewan), membiasakan doa dan ucapan santun (tolong, maaf, terima kasih), serta menjaga kebersihan lingkungan sekitar.
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h3 className="font-display text-base font-semibold text-slate-900">
            02. Jati Diri
          </h3>
          <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-600">
            Anak mengenali identitas diri, mengelola emosi saat bermain bersama, antre dan berbagi peran, serta mengembangkan koordinasi motorik kasar dan halus.
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h3 className="font-display text-base font-semibold text-slate-900">
            03. Dasar Literasi &amp; STEAM
          </h3>
          <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-600">
            Anak memahami cerita dan keaksaraan awal, membilang dan menyusun pola, bereksperimen sains sederhana, merancang konstruksi rekayasa, serta berkreasi seni.
          </p>
        </div>
      </section>

      {/* Integrasi SIKUR v2 (CSV + JSON) */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <h3 className="font-display text-base font-semibold text-slate-900">
              Ekspor &amp; Impor Data untuk sikur-v2.vercel.app
            </h3>
            <p className="mt-1 text-xs sm:text-sm text-slate-600 max-w-2xl">
              Seluruh <span className="font-mono-tabular font-semibold">{allActivities.length}</span> kegiatan dapat diekspor ke format <strong>CSV standar SIKUR v2</strong> (UTF-8 BOM, 11 kolom sesuai template resmi) maupun JSON untuk dicadangkan atau diunggah langsung ke aplikasi sikur-v2.vercel.app.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() =>
                exportActivitiesToCSV(allActivities, 'bank-ide-paud-sikur-v2.csv')
              }
              className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700 whitespace-nowrap"
            >
              <FileDown className="h-4 w-4" aria-hidden="true" />
              Unduh CSV (SIKUR v2)
            </button>

            <button
              type="button"
              onClick={() => copyText(formatActivitiesToSikurCSV(allActivities), 'csv')}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 whitespace-nowrap"
            >
              {copiedCsv ? (
                <>
                  <Check className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                  CSV Tersalin
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  Salin CSV
                </>
              )}
            </button>

            <input
              ref={fileInputRef}
              type="file"
              accept=".csv,text/csv"
              onChange={handleFileImport}
              className="hidden"
              aria-label="Pilih berkas CSV format SIKUR v2"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 whitespace-nowrap"
            >
              <Upload className="h-4 w-4" aria-hidden="true" />
              Impor CSV
            </button>
          </div>
        </div>

        {(importError || importSuccess) && (
          <div
            className={`rounded-lg border px-4 py-2.5 text-xs font-medium ${
              importError
                ? 'border-red-200 bg-red-50 text-red-800'
                : 'border-emerald-200 bg-emerald-50 text-emerald-800'
            }`}
          >
            {importError || importSuccess}
          </div>
        )}

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-slate-100 pt-4">
          <p className="text-xs text-slate-500">
            Cadangan format JSON terstruktur ({allActivities.length} kegiatan):
          </p>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => copyText(JSON.stringify(allActivities, null, 2), 'json')}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap"
            >
              {copiedJson ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                  JSON Tersalin
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  Salin Semua JSON
                </>
              )}
            </button>
            <button
              type="button"
              onClick={handleDownloadJson}
              className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800 whitespace-nowrap"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Unduh .JSON
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
