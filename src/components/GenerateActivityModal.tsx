import React, { useState } from 'react';
import { Check, Lightbulb, Loader2, RefreshCw, WifiOff, X } from 'lucide-react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import {
  AGE_GROUPS,
  AgeGroup,
  PlayActivity,
  SENTRA_LIST,
  SentraType,
  TEMA_LIST,
  TemaType,
  getAgeLabel,
} from '../types/paud';

interface GenerateActivityModalProps {
  isOpen: boolean;
  defaultAge: AgeGroup;
  onClose: () => void;
  onSaveGenerated: (activities: PlayActivity[]) => void;
}

export const GenerateActivityModal: React.FC<GenerateActivityModalProps> = ({
  isOpen,
  defaultAge,
  onClose,
  onSaveGenerated,
}) => {
  const isOnline = useOnlineStatus();
  const [usia, setUsia] = useState<AgeGroup>(defaultAge);
  const [sentra, setSentra] = useState<SentraType | 'auto'>('auto');
  const [tema, setTema] = useState<TemaType | 'auto'>('auto');
  const [jumlah, setJumlah] = useState<number>(1);
  const [topikKhusus, setTopikKhusus] = useState('');

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [results, setResults] = useState<PlayActivity[]>([]);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  if (!isOpen) return null;

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isOnline) {
      setError('Perangkat sedang offline. Sambungkan ke internet untuk menggunakan fitur generate otomatis.');
      return;
    }

    setError('');
    setIsLoading(true);
    try {
      const response = await fetch('/api/generate-activity', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          usia,
          sentra: sentra === 'auto' ? undefined : sentra,
          tema: tema === 'auto' ? undefined : tema,
          topikKhusus: topikKhusus.trim() || undefined,
          jumlah,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data?.error || 'Gagal menghasilkan ide kegiatan.');
      }

      const generated = Array.isArray(data?.activities)
        ? (data.activities as PlayActivity[])
        : [];
      if (generated.length === 0) {
        throw new Error('Tidak ada ide kegiatan yang dihasilkan. Silakan coba lagi.');
      }

      setResults(generated);
      setSelectedIds(generated.map((item) => item.id));
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : 'Terjadi gangguan saat menghubungi layanan.';
      setError(msg);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSaveSelected = () => {
    const picked = results.filter((r) => selectedIds.includes(r.id));
    if (picked.length === 0) return;
    onSaveGenerated(picked);
    setResults([]);
    setSelectedIds([]);
    setTopikKhusus('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="generate-modal-title"
      onClick={onClose}
    >
      <div
        className="flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div className="flex items-center gap-2.5">
            <Lightbulb className="h-5 w-5 text-emerald-700" aria-hidden="true" />
            <h2 id="generate-modal-title" className="font-display text-lg font-bold text-slate-900">
              Generate Ide Tema &amp; Sentra TK
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
            aria-label="Tutup jendela generate"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
          {!isOnline && (
            <div className="flex items-start gap-2.5 rounded-lg border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-xs text-amber-900">
              <WifiOff className="h-4 w-4 shrink-0 text-amber-700 mt-0.5" aria-hidden="true" />
              <span>
                Perangkat sedang offline. Fitur generate membutuhkan koneksi internet, namun Anda tetap dapat menambah ide secara manual lewat tombol <strong>Tambah Ide</strong>.
              </span>
            </div>
          )}

          {error && (
            <div className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-800">
              {error}
            </div>
          )}

          {/* Parameters Form */}
          <form onSubmit={handleGenerate} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="gen-usia" className="block text-xs font-semibold text-slate-700">
                  Kelompok Usia TK
                </label>
                <select
                  id="gen-usia"
                  value={usia}
                  onChange={(e) => setUsia(e.target.value as AgeGroup)}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
                >
                  {AGE_GROUPS.map((ag) => (
                    <option key={ag.value} value={ag.value}>
                      {ag.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="gen-jumlah" className="block text-xs font-semibold text-slate-700">
                  Jumlah Ide Dihasilkan
                </label>
                <select
                  id="gen-jumlah"
                  value={jumlah}
                  onChange={(e) => setJumlah(Number(e.target.value))}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
                >
                  <option value={1}>1 Ide Kegiatan</option>
                  <option value={2}>2 Ide Kegiatan</option>
                  <option value={3}>3 Ide Kegiatan Sekaligus</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="gen-sentra" className="block text-xs font-semibold text-slate-700">
                  Sentra / Area Bermain
                </label>
                <select
                  id="gen-sentra"
                  value={sentra}
                  onChange={(e) => setSentra(e.target.value as SentraType | 'auto')}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
                >
                  <option value="auto">Pilihkan Otomatis (Semua Sentra)</option>
                  {SENTRA_LIST.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="gen-tema" className="block text-xs font-semibold text-slate-700">
                  Tema Terkait
                </label>
                <select
                  id="gen-tema"
                  value={tema}
                  onChange={(e) => setTema(e.target.value as TemaType | 'auto')}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
                >
                  <option value="auto">Pilihkan Otomatis (Semua Tema)</option>
                  {TEMA_LIST.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="gen-topik" className="block text-xs font-semibold text-slate-700">
                Fokus Topik / Bahan Khusus (Opsional)
              </label>
              <input
                id="gen-topik"
                type="text"
                value={topikKhusus}
                onChange={(e) => setTopikKhusus(e.target.value)}
                placeholder="Contoh: Mengenal buah lokal, membuat roket kardus, permainan tradisional congklak..."
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none"
              />
            </div>

            <div className="flex items-center justify-end gap-3 pt-1">
              <button
                type="submit"
                disabled={isLoading || !isOnline}
                className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-emerald-700 disabled:opacity-50 transition-colors"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    Menyusun Ide Kegiatan...
                  </>
                ) : results.length > 0 ? (
                  <>
                    <RefreshCw className="h-4 w-4" aria-hidden="true" />
                    Generate Ulang
                  </>
                ) : (
                  <>
                    <Lightbulb className="h-4 w-4" aria-hidden="true" />
                    Buat Ide Kegiatan
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Generated Results Preview */}
          {results.length > 0 && (
            <section className="border-t border-slate-200 pt-5 space-y-4">
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-display text-base font-semibold text-slate-900">
                  Hasil Ide Baru ({selectedIds.length} dipilih)
                </h3>
                <span className="text-xs text-slate-500">
                  Periksa lalu simpan ke Bank Ide lokal Anda
                </span>
              </div>

              <div className="space-y-4">
                {results.map((item) => {
                  const checked = selectedIds.includes(item.id);
                  return (
                    <div
                      key={item.id}
                      className={`rounded-xl border p-4 transition-colors ${
                        checked
                          ? 'border-emerald-600 bg-emerald-50/30'
                          : 'border-slate-200 bg-slate-50/60 opacity-75'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="text-xs font-medium text-slate-500">
                            <span className="font-semibold text-emerald-700">{item.sentra}</span>
                            <span className="mx-1.5" aria-hidden="true">·</span>
                            <span className="font-mono-tabular">{getAgeLabel(item.usia)}</span>
                            <span className="mx-1.5" aria-hidden="true">·</span>
                            <span>{item.tema} ({item.subTema})</span>
                          </p>
                          <h4 className="mt-1 font-display text-base font-semibold text-slate-900">
                            {item.namaKegiatan}
                          </h4>
                        </div>

                        <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 cursor-pointer shrink-0">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleSelect(item.id)}
                            className="h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-600"
                          />
                          Pilih
                        </label>
                      </div>

                      <p className="mt-2.5 text-xs text-slate-700 leading-relaxed">
                        <span className="font-semibold">Loose Parts: </span>
                        {item.looseParts.join(', ')}
                      </p>

                      <p className="mt-1.5 text-xs text-slate-700 leading-relaxed">
                        <span className="font-semibold">Capaian: </span>
                        {item.tujuanCapaian.map((tc) => `[${tc.elemen}] ${tc.deskripsi}`).join(' · ')}
                      </p>

                      <ol className="mt-2 space-y-1 text-xs text-slate-600">
                        {item.langkahRingkas.map((step) => (
                          <li key={step.tahap}>
                            <span className="font-semibold text-slate-800">{step.tahap}: </span>
                            {step.instruksi}
                          </li>
                        ))}
                      </ol>
                    </div>
                  );
                })}
              </div>
            </section>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between gap-3 border-t border-slate-200 bg-slate-50 px-6 py-3.5">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
          >
            Tutup
          </button>

          {results.length > 0 && (
            <button
              type="button"
              onClick={handleSaveSelected}
              disabled={selectedIds.length === 0}
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 disabled:opacity-40"
            >
              <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
              Simpan {selectedIds.length} Ide ke Bank Tema
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
