import React, { useState } from 'react';
import {
  CalendarPlus,
  Check,
  Code2,
  Copy,
  Pencil,
  Trash2,
  X,
} from 'lucide-react';
import {
  DAYS_OF_WEEK,
  DayOfWeek,
  PlayActivity,
  getAgeLabel,
} from '../types/paud';
import { formatActivityCopyText } from '../utils/exporters';
import { SentraVisual } from './SentraVisual';

interface ActivityDetailModalProps {
  activity: PlayActivity | null;
  onClose: () => void;
  onAddToWeekly: (activity: PlayActivity, day: DayOfWeek) => void;
  onDuplicateOrEdit: (activity: PlayActivity, mode: 'edit' | 'duplicate') => void;
  onDeleteCustom: (id: string) => void;
}

export const ActivityDetailModal: React.FC<ActivityDetailModalProps> = ({
  activity,
  onClose,
  onAddToWeekly,
  onDuplicateOrEdit,
  onDeleteCustom,
}) => {
  const [selectedDay, setSelectedDay] = useState<DayOfWeek>('Senin');
  const [copiedText, setCopiedText] = useState(false);
  const [copiedJson, setCopiedJson] = useState(false);
  const [addedFeedback, setAddedFeedback] = useState(false);

  if (!activity) return null;

  const copyString = async (text: string, type: 'text' | 'json') => {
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
    if (type === 'text') {
      setCopiedText(true);
      window.setTimeout(() => setCopiedText(false), 1800);
    } else {
      setCopiedJson(true);
      window.setTimeout(() => setCopiedJson(false), 1800);
    }
  };

  const handleAssignDay = () => {
    onAddToWeekly(activity, selectedDay);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1800);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-modal-title"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-6 py-5">
          <div>
            <p className="text-xs font-medium text-slate-500">
              <span className="font-semibold text-emerald-700">{activity.sentra}</span>
              <span className="mx-1.5" aria-hidden="true">·</span>
              <span className="font-mono-tabular">{getAgeLabel(activity.usia)}</span>
              <span className="mx-1.5" aria-hidden="true">·</span>
              <span className="font-mono-tabular">{activity.durasiMenit} menit</span>
            </p>
            <h2
              id="detail-modal-title"
              className="mt-1.5 font-display text-2xl font-bold leading-snug text-slate-900"
            >
              {activity.namaKegiatan}
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Tema: <span className="font-medium text-slate-800">{activity.tema}</span> — {activity.subTema}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors"
            aria-label="Tutup detail kegiatan"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
          {/* Gambaran Rancangan & Alur Langkah Instruksi */}
          <section className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
            <div className="md:col-span-5 space-y-2">
              <SentraVisual
                sentra={activity.sentra}
                alt={`Gambaran rancangan penataan alat dan bahan ${activity.sentra}`}
                className="aspect-[4/3] w-full rounded-lg border border-slate-200"
              />
              <p className="text-xs leading-relaxed text-slate-500">
                Ilustrasi penataan area <span className="font-medium text-slate-700">{activity.sentra}</span> dengan bahan loose parts siap pakai di meja/karpet sentra.
              </p>
            </div>

            <div className="md:col-span-7">
              <h3 className="font-display text-base font-semibold text-slate-900">
                Alur Langkah Instruksi Guru
              </h3>
              <ol className="mt-3 space-y-3">
                <li className="flex gap-3 text-sm leading-relaxed">
                  <span className="font-mono-tabular flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-emerald-50 text-xs font-semibold text-emerald-800">
                    01
                  </span>
                  <div>
                    <span className="font-semibold text-slate-900">Penataan Area &amp; Bahan: </span>
                    <span className="text-slate-700">
                      Siapkan {activity.looseParts.slice(0, 3).join(', ')}
                      {activity.looseParts.length > 3 ? ` dan ${activity.looseParts.length - 3} bahan lainnya` : ''} secara terbuka agar anak mudah memilih.
                    </span>
                  </div>
                </li>
                {activity.langkahRingkas.map((step, idx) => (
                  <li key={step.tahap} className="flex gap-3 text-sm leading-relaxed">
                    <span className="font-mono-tabular flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-slate-100 text-xs font-semibold text-slate-700">
                      0{idx + 2}
                    </span>
                    <div>
                      <span className="font-semibold text-slate-900">{step.tahap}: </span>
                      <span className="text-slate-700">{step.instruksi}</span>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          {/* Alat & Bahan Loose Parts */}
          <section className="border-t border-slate-200 pt-5">
            <h3 className="font-display text-base font-semibold text-slate-900">
              Alat &amp; Bahan Loose Parts
            </h3>
            <ol className="mt-2.5 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 text-sm text-slate-700 list-decimal list-inside">
              {activity.looseParts.map((item, idx) => (
                <li key={idx} className="leading-relaxed">
                  {item}
                </li>
              ))}
            </ol>
          </section>

          {/* Tujuan Capaian Anak */}
          <section className="border-t border-slate-200 pt-5">
            <h3 className="font-display text-base font-semibold text-slate-900">
              Tujuan Capaian Anak (Kurikulum Merdeka PAUD)
            </h3>
            <div className="mt-3 space-y-3">
              {activity.tujuanCapaian.map((tp, idx) => (
                <div key={idx} className="text-sm leading-relaxed text-slate-700">
                  <span className="font-semibold text-emerald-800">{tp.elemen}: </span>
                  <span>{tp.deskripsi}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Pertanyaan Pemantik */}
          {activity.pertanyaanPemantik.length > 0 && (
            <section className="border-t border-slate-200 pt-5">
              <h3 className="font-display text-base font-semibold text-slate-900">
                Pertanyaan Pemantik Guru
              </h3>
              <ul className="mt-2.5 space-y-1.5 text-sm text-slate-700 list-disc list-inside">
                {activity.pertanyaanPemantik.map((q, idx) => (
                  <li key={idx} className="leading-relaxed">
                    “{q}”
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        {/* Footer actions */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-t border-slate-200 bg-slate-50 px-6 py-4">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => copyString(formatActivityCopyText(activity), 'text')}
              className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
            >
              {copiedText ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                  Teks Lengkap Tersalin
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  Salin Lengkap
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => copyString(JSON.stringify(activity, null, 2), 'json')}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0"
              title="Salin data terstruktur JSON untuk integrasi SIKUR v2"
            >
              {copiedJson ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                  JSON Tersalin
                </>
              ) : (
                <>
                  <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Salin JSON SIKUR
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => onDuplicateOrEdit(activity, activity.isCustom ? 'edit' : 'duplicate')}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0"
            >
              <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
              {activity.isCustom ? 'Edit' : 'Duplikat & Ubah'}
            </button>

            {activity.isCustom && (
              <button
                type="button"
                onClick={() => {
                  onDeleteCustom(activity.id);
                  onClose();
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-white px-3 py-2 text-xs font-semibold text-red-700 hover:bg-red-50 transition-colors whitespace-nowrap shrink-0"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                Hapus
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor="select-day-detail" className="sr-only">
              Pilih hari jadwal mingguan
            </label>
            <select
              id="select-day-detail"
              value={selectedDay}
              onChange={(e) => setSelectedDay(e.target.value as DayOfWeek)}
              className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-800 focus:border-emerald-600 focus:outline-none"
            >
              {DAYS_OF_WEEK.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={handleAssignDay}
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700 transition-colors whitespace-nowrap shrink-0"
            >
              {addedFeedback ? (
                <>
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  Masuk {selectedDay}
                </>
              ) : (
                <>
                  <CalendarPlus className="h-3.5 w-3.5" aria-hidden="true" />
                  Tambah ke {selectedDay}
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
