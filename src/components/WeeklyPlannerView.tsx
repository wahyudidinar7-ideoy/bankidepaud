import React, { useMemo, useState } from 'react';
import {
  Check,
  Copy,
  FileDown,
  FileSpreadsheet,
  FileText,
  Plus,
  Trash2,
} from 'lucide-react';
import {
  DAYS_OF_WEEK,
  DayOfWeek,
  PlayActivity,
  WeeklyEntry,
  WeeklyReportMeta,
  getAgeLabel,
} from '../types/paud';
import {
  exportActivitiesToCSV,
  exportWeeklyToExcel,
  exportWeeklyToPDF,
  formatWeeklyCopyText,
} from '../utils/exporters';

interface WeeklyPlannerViewProps {
  activities: PlayActivity[];
  entries: WeeklyEntry[];
  meta: WeeklyReportMeta;
  onUpdateMeta: (meta: WeeklyReportMeta) => void;
  onAddEntry: (activityId: string, hari: DayOfWeek) => void;
  onRemoveEntry: (entryId: string) => void;
  onUpdateEntryDay: (entryId: string, hari: DayOfWeek) => void;
  onUpdateEntryNote: (entryId: string, note: string) => void;
  onClearWeekly: () => void;
  onBrowseActivities: () => void;
}

export const WeeklyPlannerView: React.FC<WeeklyPlannerViewProps> = ({
  activities,
  entries,
  meta,
  onUpdateMeta,
  onAddEntry,
  onRemoveEntry,
  onUpdateEntryDay,
  onUpdateEntryNote,
  onClearWeekly,
  onBrowseActivities,
}) => {
  const [copiedWeekly, setCopiedWeekly] = useState(false);
  const [quickPickDay, setQuickPickDay] = useState<DayOfWeek>('Senin');
  const [quickPickActivityId, setQuickPickActivityId] = useState<string>(
    activities[0]?.id ?? ''
  );

  const activityMap = useMemo(
    () => new Map(activities.map((a) => [a.id, a])),
    [activities]
  );

  const loosePartsChecklist = useMemo(() => {
    const map = new Map<string, Set<DayOfWeek>>();
    entries.forEach((entry) => {
      const act = activityMap.get(entry.activityId);
      if (!act) return;
      act.looseParts.forEach((lp) => {
        const key = lp.trim();
        if (!map.has(key)) map.set(key, new Set());
        map.get(key)?.add(entry.hari);
      });
    });
    return Array.from(map.entries()).map(([bahan, days]) => ({
      bahan,
      days: DAYS_OF_WEEK.filter((d) => days.has(d)),
    }));
  }, [entries, activityMap]);

  const handleCopyWeekly = async () => {
    const text = formatWeeklyCopyText(entries, activities, meta);
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopiedWeekly(true);
    window.setTimeout(() => setCopiedWeekly(false), 2000);
  };

  return (
    <div className="space-y-8">
      {/* Header & Primary Export Controls */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Penyusun Laporan Kegiatan Mingguan PAUD
          </h1>
          <p className="mt-1.5 text-sm text-slate-600 max-w-2xl">
            Susun jadwal sentra Senin–Jumat, lengkapi identitas satuan PAUD, lalu salin atau ekspor langsung ke format PDF dan Excel (2 lembar: Jadwal &amp; Rekap Loose Parts).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleCopyWeekly}
            disabled={entries.length === 0}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 disabled:opacity-40 transition-colors whitespace-nowrap shrink-0"
          >
            {copiedWeekly ? (
              <>
                <Check className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                Laporan Tersalin
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" aria-hidden="true" />
                Salin Teks Lengkap
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              const ordered = DAYS_OF_WEEK.flatMap((d) =>
                entries
                  .filter((e) => e.hari === d)
                  .map((e) => activityMap.get(e.activityId))
                  .filter((a): a is PlayActivity => Boolean(a))
              );
              exportActivitiesToCSV(ordered, 'laporan-mingguan-sikur-v2.csv');
            }}
            disabled={entries.length === 0}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 disabled:opacity-40 transition-colors whitespace-nowrap shrink-0"
          >
            <FileDown className="h-4 w-4 text-emerald-700" aria-hidden="true" />
            Ekspor CSV (SIKUR)
          </button>

          <button
            type="button"
            onClick={() => exportWeeklyToExcel(entries, activities, meta)}
            disabled={entries.length === 0}
            className="inline-flex items-center gap-2 rounded-lg border border-emerald-700 bg-white px-4 py-2 text-xs font-semibold text-emerald-800 hover:bg-emerald-50 disabled:opacity-40 transition-colors whitespace-nowrap shrink-0"
          >
            <FileSpreadsheet className="h-4 w-4" aria-hidden="true" />
            Ekspor Excel (.xlsx)
          </button>

          <button
            type="button"
            onClick={() => exportWeeklyToPDF(entries, activities, meta)}
            disabled={entries.length === 0}
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700 disabled:opacity-40 transition-colors whitespace-nowrap shrink-0"
          >
            <FileText className="h-4 w-4" aria-hidden="true" />
            Ekspor PDF (.pdf)
          </button>
        </div>
      </div>

      {/* Metadata Satuan PAUD */}
      <section className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-3">
          <h2 className="font-display text-base font-semibold text-slate-900">
            Identitas Laporan Mingguan
          </h2>
          <span className="font-mono-tabular text-xs text-slate-500">
            {entries.length} kegiatan terjadwal
          </span>
        </div>

        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div>
            <label htmlFor="meta-satuan" className="block text-xs font-medium text-slate-600">
              Nama Satuan PAUD
            </label>
            <input
              id="meta-satuan"
              type="text"
              value={meta.namaSatuan}
              onChange={(e) => onUpdateMeta({ ...meta, namaSatuan: e.target.value })}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="meta-kelompok" className="block text-xs font-medium text-slate-600">
              Kelompok Usia
            </label>
            <input
              id="meta-kelompok"
              type="text"
              value={meta.kelompokUsia}
              onChange={(e) => onUpdateMeta({ ...meta, kelompokUsia: e.target.value })}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="meta-tema" className="block text-xs font-medium text-slate-600">
              Tema / Topik Mingguan
            </label>
            <input
              id="meta-tema"
              type="text"
              value={meta.temaMingguan}
              onChange={(e) => onUpdateMeta({ ...meta, temaMingguan: e.target.value })}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="meta-semester" className="block text-xs font-medium text-slate-600">
              Semester &amp; Minggu Ke-
            </label>
            <div className="mt-1 grid grid-cols-2 gap-2">
              <input
                id="meta-semester"
                type="text"
                value={meta.semester}
                onChange={(e) => onUpdateMeta({ ...meta, semester: e.target.value })}
                placeholder="Semester 1"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
              />
              <input
                aria-label="Minggu ke"
                type="text"
                value={meta.mingguKe}
                onChange={(e) => onUpdateMeta({ ...meta, mingguKe: e.target.value })}
                placeholder="Minggu ke-4"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
              />
            </div>
          </div>
          <div>
            <label htmlFor="meta-guru" className="block text-xs font-medium text-slate-600">
              Guru Kelas / Pendidik
            </label>
            <input
              id="meta-guru"
              type="text"
              value={meta.namaGuru}
              onChange={(e) => onUpdateMeta({ ...meta, namaGuru: e.target.value })}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="meta-kepala" className="block text-xs font-medium text-slate-600">
              Kepala Satuan &amp; Tanggal Laporan
            </label>
            <div className="mt-1 grid grid-cols-2 gap-2">
              <input
                id="meta-kepala"
                type="text"
                value={meta.namaKepala}
                onChange={(e) => onUpdateMeta({ ...meta, namaKepala: e.target.value })}
                placeholder="Nama Kepala"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
              />
              <input
                aria-label="Tanggal laporan"
                type="text"
                value={meta.tanggalLaporan}
                onChange={(e) => onUpdateMeta({ ...meta, tanggalLaporan: e.target.value })}
                placeholder="Kota, Tanggal"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Quick Add Activity Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-100/70 px-5 py-4">
        <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 flex-1">
          <span className="text-xs font-semibold text-slate-800 whitespace-nowrap">
            Tambah Cepat ke Jadwal:
          </span>
          <select
            aria-label="Pilih hari"
            value={quickPickDay}
            onChange={(e) => setQuickPickDay(e.target.value as DayOfWeek)}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-900 focus:border-emerald-600 focus:outline-none"
          >
            {DAYS_OF_WEEK.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
          <select
            aria-label="Pilih kegiatan main"
            value={quickPickActivityId}
            onChange={(e) => setQuickPickActivityId(e.target.value)}
            className="flex-1 min-w-0 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 focus:border-emerald-600 focus:outline-none"
          >
            {activities.map((a) => (
              <option key={a.id} value={a.id}>
                [{getAgeLabel(a.usia)}] {a.namaKegiatan} — {a.sentra}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={() => quickPickActivityId && onAddEntry(quickPickActivityId, quickPickDay)}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 whitespace-nowrap shrink-0"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            Masukkan
          </button>
        </div>

        {entries.length > 0 && (
          <button
            type="button"
            onClick={onClearWeekly}
            className="text-xs font-semibold text-red-700 hover:underline whitespace-nowrap shrink-0"
          >
            Kosongkan Jadwal
          </button>
        )}
      </div>

      {/* Empty State or Schedule Table */}
      {entries.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
          <p className="font-display text-lg font-semibold text-slate-900">
            Belum ada kegiatan di jadwal mingguan
          </p>
          <p className="mt-1.5 text-sm text-slate-600 max-w-md mx-auto">
            Pilih kegiatan dari Bank Ide menggunakan tombol “+ Mingguan”, atau tambahkan langsung melalui pemilih cepat di atas.
          </p>
          <button
            type="button"
            onClick={onBrowseActivities}
            className="mt-5 rounded-lg bg-emerald-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-emerald-700 transition-colors"
          >
            Jelajahi Bank Ide Kegiatan
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Day-by-day rows */}
          <div className="space-y-4">
            {DAYS_OF_WEEK.map((day) => {
              const dayItems = entries.filter((e) => e.hari === day);
              return (
                <div key={day} className="rounded-xl border border-slate-200 bg-white overflow-hidden">
                  <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/70 px-5 py-3">
                    <h3 className="font-display text-base font-semibold text-slate-900">{day}</h3>
                    <span className="font-mono-tabular text-xs text-slate-500">
                      {dayItems.length} kegiatan
                    </span>
                  </div>

                  {dayItems.length === 0 ? (
                    <p className="px-5 py-4 text-xs text-slate-500">
                      Belum ada kegiatan main untuk hari {day}.
                    </p>
                  ) : (
                    <div className="divide-y divide-slate-100">
                      {dayItems.map((entry) => {
                        const act = activityMap.get(entry.activityId);
                        if (!act) return null;
                        return (
                          <div key={entry.id} className="p-5 flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                            <div className="flex-1 min-w-0">
                              <p className="text-xs font-medium text-slate-500">
                                <span className="font-semibold text-emerald-700">{act.sentra}</span>
                                <span className="mx-1.5" aria-hidden="true">·</span>
                                <span className="font-mono-tabular">{getAgeLabel(act.usia)}</span>
                                <span className="mx-1.5" aria-hidden="true">·</span>
                                <span>{act.tema}</span>
                              </p>
                              <h4 className="mt-1 font-display text-base font-semibold text-slate-900">
                                {act.namaKegiatan}
                              </h4>
                              <p className="mt-1.5 text-xs text-slate-600">
                                <span className="font-semibold text-slate-700">Loose Parts: </span>
                                {act.looseParts.join(', ')}
                              </p>
                              <p className="mt-1 text-xs text-slate-600">
                                <span className="font-semibold text-slate-700">Capaian: </span>
                                {act.tujuanCapaian.map((c) => `[${c.elemen}] ${c.deskripsi}`).join(' · ')}
                              </p>

                              <div className="mt-3">
                                <label htmlFor={`note-${entry.id}`} className="sr-only">
                                  Catatan refleksi guru untuk {act.namaKegiatan}
                                </label>
                                <input
                                  id={`note-${entry.id}`}
                                  type="text"
                                  value={entry.catatanGuru ?? ''}
                                  onChange={(e) => onUpdateEntryNote(entry.id, e.target.value)}
                                  placeholder="Tambahkan catatan evaluasi / refleksi guru untuk hari ini (opsional)..."
                                  className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs text-slate-800 placeholder:text-slate-400 focus:border-emerald-600 focus:bg-white focus:outline-none"
                                />
                              </div>
                            </div>

                            <div className="flex items-center gap-2 shrink-0">
                              <select
                                aria-label={`Pindah hari untuk ${act.namaKegiatan}`}
                                value={entry.hari}
                                onChange={(e) => onUpdateEntryDay(entry.id, e.target.value as DayOfWeek)}
                                className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 focus:border-emerald-600 focus:outline-none"
                              >
                                {DAYS_OF_WEEK.map((d) => (
                                  <option key={d} value={d}>
                                    {d}
                                  </option>
                                ))}
                              </select>

                              <button
                                type="button"
                                onClick={() => onRemoveEntry(entry.id)}
                                aria-label={`Hapus ${act.namaKegiatan} dari jadwal`}
                                className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:border-red-200 hover:bg-red-50 hover:text-red-700 transition-colors"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Consolidated Loose Parts Preparation Table */}
          <section className="rounded-xl border border-slate-200 bg-white overflow-hidden">
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
              <div>
                <h3 className="font-display text-base font-semibold text-slate-900">
                  Rekap Kebutuhan Alat &amp; Bahan Loose Parts Mingguan
                </h3>
                <p className="mt-0.5 text-xs text-slate-500">
                  Otomatis terangkum dari seluruh kegiatan di atas dan ikut tersimpan di Sheet 2 file Excel.
                </p>
              </div>
              <span className="font-mono-tabular text-xs font-semibold text-emerald-700">
                {loosePartsChecklist.length} item bahan
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-slate-200 bg-slate-50 text-slate-600">
                  <tr>
                    <th className="py-2.5 px-4 font-semibold w-12">No</th>
                    <th className="py-2.5 px-4 font-semibold">Alat &amp; Bahan Loose Parts</th>
                    <th className="py-2.5 px-4 font-semibold">Digunakan Pada Hari</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {loosePartsChecklist.map((row, idx) => (
                    <tr key={row.bahan} className="hover:bg-slate-50/60">
                      <td className="py-2.5 px-4 font-mono-tabular text-slate-500">{idx + 1}</td>
                      <td className="py-2.5 px-4 font-medium text-slate-800">{row.bahan}</td>
                      <td className="py-2.5 px-4 text-slate-600">{row.days.join(', ')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}
    </div>
  );
};
