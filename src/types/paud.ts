export type AgeGroup = '4-5' | '5-6';

export type SentraType =
  | 'Sentra Balok & Konstruksi'
  | 'Sentra Bahan Alam & Sains'
  | 'Sentra Seni & Kreasi'
  | 'Sentra Main Peran'
  | 'Sentra Persiapan'
  | 'Sentra Imtaq & Budi Pekerti'
  | 'Sentra Gerak & Musik';

export type TemaType =
  | 'Aku Sayang Bumi'
  | 'Aku Cinta Indonesia'
  | 'Bermain dan Bekerjasama'
  | 'Imajinasiku & Kreativitas'
  | 'Diriku & Keluargaku'
  | 'Lingkungan Sekitarku';

export type CapaianElement =
  | 'Nilai Agama & Budi Pekerti'
  | 'Jati Diri'
  | 'Dasar Literasi & STEAM';

export type DayOfWeek = 'Senin' | 'Selasa' | 'Rabu' | 'Kamis' | 'Jumat';

export interface TujuanCapaianItem {
  elemen: CapaianElement;
  deskripsi: string;
}

export interface LangkahRingkasItem {
  tahap: 'Pembukaan' | 'Inti' | 'Refleksi';
  instruksi: string;
}

export interface PlayActivity {
  id: string;
  namaKegiatan: string;
  sentra: SentraType;
  tema: TemaType;
  subTema: string;
  usia: AgeGroup;
  durasiMenit: number;
  looseParts: string[];
  tujuanCapaian: TujuanCapaianItem[];
  langkahRingkas: LangkahRingkasItem[];
  pertanyaanPemantik: string[];
  isCustom?: boolean;
}

export interface WeeklyEntry {
  id: string;
  hari: DayOfWeek;
  activityId: string;
  catatanGuru?: string;
}

export interface WeeklyReportMeta {
  namaSatuan: string;
  namaGuru: string;
  namaKepala: string;
  kelompokUsia: string;
  semester: string;
  mingguKe: string;
  tahunAjaran: string;
  temaMingguan: string;
  tanggalLaporan: string;
}

export const AGE_GROUPS: { value: AgeGroup; label: string; shortLabel: string }[] = [
  { value: '4-5', label: 'Kelompok A · 4–5 Tahun', shortLabel: '4–5 Tahun' },
  { value: '5-6', label: 'Kelompok B · 5–6 Tahun', shortLabel: '5–6 Tahun' },
];

export const SENTRA_LIST: SentraType[] = [
  'Sentra Balok & Konstruksi',
  'Sentra Bahan Alam & Sains',
  'Sentra Seni & Kreasi',
  'Sentra Main Peran',
  'Sentra Persiapan',
  'Sentra Imtaq & Budi Pekerti',
  'Sentra Gerak & Musik',
];

export const TEMA_LIST: TemaType[] = [
  'Aku Sayang Bumi',
  'Aku Cinta Indonesia',
  'Bermain dan Bekerjasama',
  'Imajinasiku & Kreativitas',
  'Diriku & Keluargaku',
  'Lingkungan Sekitarku',
];

export const DAYS_OF_WEEK: DayOfWeek[] = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat'];

export function getAgeLabel(age: AgeGroup): string {
  return AGE_GROUPS.find((a) => a.value === age)?.label ?? age;
}
