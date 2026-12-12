import React, { useState } from 'react';
import { Check, Copy, Download } from 'lucide-react';
import { LOOSE_PARTS_GUIDE } from '../data/activities';
import { PlayActivity } from '../types/paud';

interface LoosePartsGuideViewProps {
  allActivities: PlayActivity[];
}

export const LoosePartsGuideView: React.FC<LoosePartsGuideViewProps> = ({
  allActivities,
}) => {
  const [copiedJson, setCopiedJson] = useState(false);

  const handleCopyAllJson = async () => {
    const payload = JSON.stringify(allActivities, null, 2);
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
    setCopiedJson(true);
    window.setTimeout(() => setCopiedJson(false), 2000);
  };

  const handleDownloadJson = () => {
    const blob = new Blob([JSON.stringify(allActivities, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'sikur-v2-bank-ide-paud.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-8">
      <div className="border-b border-slate-200 pb-6">
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
          Panduan Loose Parts &amp; Integrasi SIKUR v2
        </h1>
        <p className="mt-1.5 text-sm text-slate-600 max-w-3xl">
          Referensi 7 kategori bahan lepasan (loose parts) ramah anak, standar keamanan berdasarkan kelompok usia, serta ekspor data JSON siap tempel untuk modul modul ajar di sikur-v2.vercel.app.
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

      {/* Integrasi SIKUR v2 */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="font-display text-base font-semibold text-slate-900">
            Cadangkan &amp; Integrasikan ke sikur-v2.vercel.app
          </h3>
          <p className="mt-1 text-xs sm:text-sm text-slate-600 max-w-2xl">
            Seluruh <span className="font-mono-tabular font-semibold">{allActivities.length}</span> kegiatan (termasuk ide buatan Anda) dapat disalin atau diunduh sebagai berkas JSON terstruktur untuk dimasukkan ke basis data SIKUR v2.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={handleCopyAllJson}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 whitespace-nowrap"
          >
            {copiedJson ? (
              <>
                <Check className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                JSON Tersalin
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" aria-hidden="true" />
                Salin Semua JSON
              </>
            )}
          </button>
          <button
            type="button"
            onClick={handleDownloadJson}
            className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 whitespace-nowrap"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Unduh .JSON
          </button>
        </div>
      </section>
    </div>
  );
};
