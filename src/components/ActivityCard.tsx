import React, { useState } from 'react';
import { Bookmark, CalendarPlus, Check, Copy, Eye } from 'lucide-react';
import { PlayActivity, getAgeLabel } from '../types/paud';
import { formatActivityCopyText } from '../utils/exporters';
import { SentraVisual } from './SentraVisual';

interface ActivityCardProps {
  activity: PlayActivity;
  isFavorite: boolean;
  isInWeekly: boolean;
  onToggleFavorite: (id: string) => void;
  onOpenDetail: (activity: PlayActivity) => void;
  onQuickAddWeekly: (activity: PlayActivity) => void;
}

export const ActivityCard: React.FC<ActivityCardProps> = ({
  activity,
  isFavorite,
  isInWeekly,
  onToggleFavorite,
  onOpenDetail,
  onQuickAddWeekly,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formatActivityCopyText(activity));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback copy via temporary textarea
      const ta = document.createElement('textarea');
      ta.value = formatActivityCopyText(activity);
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <article className="flex flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-slate-300">
      <div>
        <button
          type="button"
          onClick={() => onOpenDetail(activity)}
          className="-mx-5 -mt-5 mb-4 block w-[calc(100%+2.5rem)] overflow-hidden border-b border-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
          aria-label={`Lihat gambaran rancangan ${activity.namaKegiatan}`}
        >
          <SentraVisual
            sentra={activity.sentra}
            alt={`Gambaran penataan ${activity.sentra} untuk ${activity.namaKegiatan}`}
            className="aspect-[16/9] w-full transition-transform duration-200 hover:scale-[1.02]"
          />
        </button>

        {/* Quiet 1-line unboxed metadata kicker */}
        <div className="flex items-start justify-between gap-3">
          <p className="text-xs font-medium text-slate-500 leading-relaxed">
            <span className="text-emerald-700 font-semibold">{activity.sentra}</span>
            <span className="mx-1.5" aria-hidden="true">·</span>
            <span className="font-mono-tabular">{getAgeLabel(activity.usia)}</span>
            <span className="mx-1.5" aria-hidden="true">·</span>
            <span className="font-mono-tabular">{activity.durasiMenit} mnt</span>
            {activity.isCustom && (
              <>
                <span className="mx-1.5" aria-hidden="true">·</span>
                <span className="text-slate-700 font-semibold">Buatan Sendiri</span>
              </>
            )}
          </p>

          <button
            type="button"
            onClick={() => onToggleFavorite(activity.id)}
            aria-label={isFavorite ? 'Hapus dari favorit' : 'Simpan ke favorit'}
            aria-pressed={isFavorite}
            className={`shrink-0 rounded-lg p-1.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 ${
              isFavorite
                ? 'text-emerald-700 bg-emerald-50'
                : 'text-slate-400 hover:bg-slate-100 hover:text-slate-700'
            }`}
          >
            <Bookmark className="h-4 w-4" fill={isFavorite ? 'currentColor' : 'none'} />
          </button>
        </div>

        {/* Title & Theme */}
        <h3 className="mt-2 font-display text-lg font-semibold leading-snug text-slate-900">
          <button
            type="button"
            onClick={() => onOpenDetail(activity)}
            className="text-left hover:text-emerald-700 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
          >
            {activity.namaKegiatan}
          </button>
        </h3>
        <p className="mt-1 text-xs text-slate-500">
          Tema: <span className="font-medium text-slate-700">{activity.tema}</span> — {activity.subTema}
        </p>

        {/* Loose parts summary */}
        <div className="mt-4 border-t border-slate-100 pt-3">
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-xs font-semibold text-slate-700">Alat &amp; Bahan Loose Parts</span>
            <span className="font-mono-tabular text-xs text-slate-500">{activity.looseParts.length} bahan</span>
          </div>
          <p className="mt-1 text-xs leading-relaxed text-slate-600 line-clamp-2">
            {activity.looseParts.join(', ')}
          </p>
        </div>

        {/* Capaian Anak preview */}
        <div className="mt-3 border-t border-slate-100 pt-3">
          <span className="text-xs font-semibold text-slate-700">Tujuan Capaian Anak</span>
          <p className="mt-1 text-xs leading-relaxed text-slate-600 line-clamp-2">
            <span className="font-medium text-slate-800">{activity.tujuanCapaian[0]?.elemen}:</span>{' '}
            {activity.tujuanCapaian[0]?.deskripsi}
          </p>
        </div>

        {/* Langkah Ringkas preview */}
        <div className="mt-3 border-t border-slate-100 pt-3">
          <span className="text-xs font-semibold text-slate-700">Langkah Ringkas</span>
          <ol className="mt-1 space-y-1 text-xs text-slate-600">
            {activity.langkahRingkas.map((step) => (
              <li key={step.tahap} className="truncate">
                <span className="font-medium text-slate-800">{step.tahap}:</span> {step.instruksi}
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* Bottom action bar */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-3.5">
        <button
          type="button"
          onClick={() => onOpenDetail(activity)}
          className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
        >
          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
          Detail
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 ${
              copied
                ? 'border-emerald-600 bg-emerald-50 text-emerald-800'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                Tersalin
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
            onClick={() => onQuickAddWeekly(activity)}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 ${
              isInWeekly
                ? 'bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100'
                : 'bg-emerald-600 text-white hover:bg-emerald-700'
            }`}
          >
            <CalendarPlus className="h-3.5 w-3.5" aria-hidden="true" />
            {isInWeekly ? 'Terjadwal' : '+ Mingguan'}
          </button>
        </div>
      </div>
    </article>
  );
};
