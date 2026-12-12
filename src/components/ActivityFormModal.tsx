import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import {
  AGE_GROUPS,
  AgeGroup,
  CapaianElement,
  PlayActivity,
  SENTRA_LIST,
  SentraType,
  TEMA_LIST,
  TemaType,
} from '../types/paud';

interface ActivityFormModalProps {
  isOpen: boolean;
  initialActivity: PlayActivity | null;
  mode: 'create' | 'edit' | 'duplicate';
  onClose: () => void;
  onSave: (activity: PlayActivity) => void;
}

export const ActivityFormModal: React.FC<ActivityFormModalProps> = ({
  isOpen,
  initialActivity,
  mode,
  onClose,
  onSave,
}) => {
  const [namaKegiatan, setNamaKegiatan] = useState('');
  const [sentra, setSentra] = useState<SentraType>(SENTRA_LIST[0]);
  const [tema, setTema] = useState<TemaType>(TEMA_LIST[0]);
  const [subTema, setSubTema] = useState('');
  const [usia, setUsia] = useState<AgeGroup>('4-5');
  const [durasiMenit, setDurasiMenit] = useState(45);
  const [loosePartsText, setLoosePartsText] = useState('');
  const [elemen1, setElemen1] = useState<CapaianElement>('Dasar Literasi & STEAM');
  const [capaian1, setCapaian1] = useState('');
  const [elemen2, setElemen2] = useState<CapaianElement>('Jati Diri');
  const [capaian2, setCapaian2] = useState('');
  const [pembukaan, setPembukaan] = useState('');
  const [inti, setInti] = useState('');
  const [refleksi, setRefleksi] = useState('');
  const [pemantikText, setPemantikText] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    setError('');
    if (initialActivity) {
      setNamaKegiatan(
        mode === 'duplicate'
          ? `${initialActivity.namaKegiatan} (Salinan)`
          : initialActivity.namaKegiatan
      );
      setSentra(initialActivity.sentra);
      setTema(initialActivity.tema);
      setSubTema(initialActivity.subTema);
      setUsia(initialActivity.usia);
      setDurasiMenit(initialActivity.durasiMenit);
      setLoosePartsText(initialActivity.looseParts.join('\n'));
      setElemen1(initialActivity.tujuanCapaian[0]?.elemen ?? 'Dasar Literasi & STEAM');
      setCapaian1(initialActivity.tujuanCapaian[0]?.deskripsi ?? '');
      setElemen2(initialActivity.tujuanCapaian[1]?.elemen ?? 'Jati Diri');
      setCapaian2(initialActivity.tujuanCapaian[1]?.deskripsi ?? '');
      setPembukaan(initialActivity.langkahRingkas.find((l) => l.tahap === 'Pembukaan')?.instruksi ?? '');
      setInti(initialActivity.langkahRingkas.find((l) => l.tahap === 'Inti')?.instruksi ?? '');
      setRefleksi(initialActivity.langkahRingkas.find((l) => l.tahap === 'Refleksi')?.instruksi ?? '');
      setPemantikText(initialActivity.pertanyaanPemantik.join('\n'));
    } else {
      setNamaKegiatan('');
      setSentra(SENTRA_LIST[0]);
      setTema(TEMA_LIST[0]);
      setSubTema('');
      setUsia('4-5');
      setDurasiMenit(45);
      setLoosePartsText('');
      setElemen1('Dasar Literasi & STEAM');
      setCapaian1('');
      setElemen2('Jati Diri');
      setCapaian2('');
      setPembukaan('');
      setInti('');
      setRefleksi('');
      setPemantikText('');
    }
  }, [isOpen, initialActivity, mode]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const looseParts = loosePartsText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);

    if (!namaKegiatan.trim() || looseParts.length === 0 || !capaian1.trim() || !inti.trim()) {
      setError('Mohon lengkapi nama kegiatan, minimal 1 bahan loose parts, tujuan capaian, dan langkah inti.');
      return;
    }

    const tujuanCapaian = [{ elemen: elemen1, deskripsi: capaian1.trim() }];
    if (capaian2.trim()) {
      tujuanCapaian.push({ elemen: elemen2, deskripsi: capaian2.trim() });
    }

    const payload: PlayActivity = {
      id:
        mode === 'edit' && initialActivity
          ? initialActivity.id
          : `custom-${Date.now()}`,
      namaKegiatan: namaKegiatan.trim(),
      sentra,
      tema,
      subTema: subTema.trim() || 'Kegiatan Bermain Sentra',
      usia,
      durasiMenit: Number(durasiMenit) || 45,
      looseParts,
      tujuanCapaian,
      langkahRingkas: [
        { tahap: 'Pembukaan', instruksi: pembukaan.trim() || 'Ajak anak berdiskusi tentang tema dan aturan main sentra.' },
        { tahap: 'Inti', instruksi: inti.trim() },
        { tahap: 'Refleksi', instruksi: refleksi.trim() || 'Anak menceritakan hasil karya dan merapikan bahan loose parts.' },
      ],
      pertanyaanPemantik: pemantikText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      isCustom: true,
    };

    onSave(payload);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="form-modal-title"
    >
      <div className="flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <h2 id="form-modal-title" className="font-display text-lg font-bold text-slate-900">
            {mode === 'edit'
              ? 'Edit Ide Kegiatan PAUD'
              : mode === 'duplicate'
              ? 'Sesuaikan Salinan Kegiatan'
              : 'Tambah Ide Kegiatan Bermain Baru'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
            aria-label="Tutup formulir"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
          {error && (
            <div className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-800">
              {error}
            </div>
          )}

          <div>
            <label htmlFor="nama-kegiatan" className="block text-xs font-semibold text-slate-700">
              Nama Kegiatan Main *
            </label>
            <input
              id="nama-kegiatan"
              type="text"
              required
              value={namaKegiatan}
              onChange={(e) => setNamaKegiatan(e.target.value)}
              placeholder="Contoh: Membangun Kebun Sayur Mini dari Ranting & Tutup Botol"
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="sentra-select" className="block text-xs font-semibold text-slate-700">
                Sentra / Area Bermain
              </label>
              <select
                id="sentra-select"
                value={sentra}
                onChange={(e) => setSentra(e.target.value as SentraType)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
              >
                {SENTRA_LIST.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="usia-select" className="block text-xs font-semibold text-slate-700">
                Kelompok Usia
              </label>
              <select
                id="usia-select"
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
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label htmlFor="tema-select" className="block text-xs font-semibold text-slate-700">
                Tema Terkait
              </label>
              <select
                id="tema-select"
                value={tema}
                onChange={(e) => setTema(e.target.value as TemaType)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
              >
                {TEMA_LIST.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="subtema-input" className="block text-xs font-semibold text-slate-700">
                Subtema
              </label>
              <input
                id="subtema-input"
                type="text"
                value={subTema}
                onChange={(e) => setSubTema(e.target.value)}
                placeholder="Contoh: Tanaman di Sekolah"
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="durasi-input" className="block text-xs font-semibold text-slate-700">
                Durasi (Menit)
              </label>
              <input
                id="durasi-input"
                type="number"
                min={15}
                max={120}
                value={durasiMenit}
                onChange={(e) => setDurasiMenit(Number(e.target.value))}
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono-tabular text-slate-900 focus:border-emerald-600 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="loose-parts-input" className="block text-xs font-semibold text-slate-700">
              Alat &amp; Bahan Loose Parts (tulis 1 bahan per baris) *
            </label>
            <textarea
              id="loose-parts-input"
              rows={3}
              required
              value={loosePartsText}
              onChange={(e) => setLoosePartsText(e.target.value)}
              placeholder={"Balok unit kayu\nRanting pohon kering\nTutup botol plastik warna-warni\nKain flanel hijau"}
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-slate-200 pt-4">
            <div>
              <label htmlFor="elemen-1" className="block text-xs font-semibold text-slate-700">
                Tujuan Capaian Anak 1 *
              </label>
              <select
                id="elemen-1"
                value={elemen1}
                onChange={(e) => setElemen1(e.target.value as CapaianElement)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-900 focus:border-emerald-600 focus:outline-none"
              >
                <option value="Nilai Agama & Budi Pekerti">Nilai Agama &amp; Budi Pekerti</option>
                <option value="Jati Diri">Jati Diri</option>
                <option value="Dasar Literasi & STEAM">Dasar Literasi &amp; STEAM</option>
              </select>
              <textarea
                rows={2}
                required
                value={capaian1}
                onChange={(e) => setCapaian1(e.target.value)}
                placeholder="Anak mampu mengelompokkan benda dan menyusun bangunan seimbang..."
                className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-900 focus:border-emerald-600 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="elemen-2" className="block text-xs font-semibold text-slate-700">
                Tujuan Capaian Anak 2 (Opsional)
              </label>
              <select
                id="elemen-2"
                value={elemen2}
                onChange={(e) => setElemen2(e.target.value as CapaianElement)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-900 focus:border-emerald-600 focus:outline-none"
              >
                <option value="Nilai Agama & Budi Pekerti">Nilai Agama &amp; Budi Pekerti</option>
                <option value="Jati Diri">Jati Diri</option>
                <option value="Dasar Literasi & STEAM">Dasar Literasi &amp; STEAM</option>
              </select>
              <textarea
                rows={2}
                value={capaian2}
                onChange={(e) => setCapaian2(e.target.value)}
                placeholder="Anak berlatih bekerja sama dan berbagi alat main dengan teman..."
                className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-900 focus:border-emerald-600 focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-3 border-t border-slate-200 pt-4">
            <p className="text-xs font-semibold text-slate-800">Langkah-langkah Ringkas</p>
            <div>
              <label htmlFor="step-pembukaan" className="block text-xs font-medium text-slate-600">
                1. Pembukaan / Pijakan Awal
              </label>
              <input
                id="step-pembukaan"
                type="text"
                value={pembukaan}
                onChange={(e) => setPembukaan(e.target.value)}
                placeholder="Ajak anak mengamati bahan loose parts dan menyepakati aturan main."
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-900 focus:border-emerald-600 focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="step-inti" className="block text-xs font-medium text-slate-600">
                2. Inti / Eksplorasi Bermain *
              </label>
              <textarea
                id="step-inti"
                rows={2}
                required
                value={inti}
                onChange={(e) => setInti(e.target.value)}
                placeholder="Anak merancang dan menyusun proyek menggunakan loose parts pilihan sendiri..."
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-900 focus:border-emerald-600 focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="step-refleksi" className="block text-xs font-medium text-slate-600">
                3. Refleksi &amp; Beres-beres
              </label>
              <input
                id="step-refleksi"
                type="text"
                value={refleksi}
                onChange={(e) => setRefleksi(e.target.value)}
                placeholder="Anak menceritakan karyanya dan mengembalikan bahan ke wadah semula."
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-900 focus:border-emerald-600 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="pemantik-input" className="block text-xs font-semibold text-slate-700">
              Pertanyaan Pemantik Guru (1 per baris, opsional)
            </label>
            <textarea
              id="pemantik-input"
              rows={2}
              value={pemantikText}
              onChange={(e) => setPemantikText(e.target.value)}
              placeholder={"Bahan apa yang paling kuat untuk menahan atap?\nBagaimana perasaanmu setelah membangun bersama?"}
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-900 focus:border-emerald-600 focus:outline-none"
            />
          </div>

          <div className="flex items-center justify-end gap-3 border-t border-slate-200 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              Batal
            </button>
            <button
              type="submit"
              className="rounded-lg bg-emerald-600 px-5 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
            >
              Simpan ke Bank Ide Lokal
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
