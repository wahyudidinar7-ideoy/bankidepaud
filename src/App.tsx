import React, { useMemo, useState } from 'react';
import {
  Bookmark,
  Check,
  FileDown,
  FileSpreadsheet,
  FileText,
  Lightbulb,
  Plus,
  RotateCcw,
  Search,
  X,
} from 'lucide-react';
import { ActivityCard } from './components/ActivityCard';
import { ActivityDetailModal } from './components/ActivityDetailModal';
import { ActivityFormModal } from './components/ActivityFormModal';
import { GenerateActivityModal } from './components/GenerateActivityModal';
import { LoosePartsGuideView } from './components/LoosePartsGuideView';
import { OfflineBanner } from './components/OfflineBanner';
import { PWAInstallButton } from './components/PWAInstallButton';
import { WeeklyPlannerView } from './components/WeeklyPlannerView';
import { INITIAL_ACTIVITIES } from './data/activities';
import { useLocalStorage } from './hooks/useLocalStorage';
import {
  AGE_GROUPS,
  AgeGroup,
  DAYS_OF_WEEK,
  DayOfWeek,
  PlayActivity,
  SENTRA_LIST,
  SentraType,
  TEMA_LIST,
  TemaType,
  WeeklyEntry,
  WeeklyReportMeta,
  getAgeLabel,
} from './types/paud';
import {
  exportActivitiesToCSV,
  exportActivitiesToExcel,
  exportActivitiesToPDF,
} from './utils/exporters';

type ActiveTab = 'bank' | 'weekly' | 'guide';

const DEFAULT_WEEKLY_ENTRIES: WeeklyEntry[] = [
  { id: 'wk-init-1', hari: 'Senin', activityId: 'act-45-01', catatanGuru: '' },
  { id: 'wk-init-2', hari: 'Selasa', activityId: 'act-45-02', catatanGuru: '' },
  { id: 'wk-init-3', hari: 'Rabu', activityId: 'act-45-03', catatanGuru: '' },
  { id: 'wk-init-4', hari: 'Kamis', activityId: 'act-45-04', catatanGuru: '' },
  { id: 'wk-init-5', hari: 'Jumat', activityId: 'act-45-05', catatanGuru: '' },
];

const DEFAULT_REPORT_META: WeeklyReportMeta = {
  namaSatuan: 'TK Tunas Harapan Nusantara',
  namaGuru: 'Ibu Sari Wulandari, S.Pd.',
  namaKepala: 'Ibu Dra. Ratna Dewi',
  kelompokUsia: 'Kelompok A (4–5 Tahun)',
  semester: 'Semester 1',
  mingguKe: 'Minggu ke-4',
  tahunAjaran: '2025/2026',
  temaMingguan: 'Lingkungan Sekitarku & Aku Sayang Bumi',
  tanggalLaporan: 'Jumat, 12 Desember 2025',
};

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('bank');

  // Offline persistent states
  const [customActivities, setCustomActivities] = useLocalStorage<PlayActivity[]>(
    'sikur_paud_custom_activities_v1',
    []
  );
  const [favorites, setFavorites] = useLocalStorage<string[]>(
    'sikur_paud_favorites_v1',
    []
  );
  const [weeklyEntries, setWeeklyEntries] = useLocalStorage<WeeklyEntry[]>(
    'sikur_paud_weekly_entries_v1',
    DEFAULT_WEEKLY_ENTRIES
  );
  const [reportMeta, setReportMeta] = useLocalStorage<WeeklyReportMeta>(
    'sikur_paud_weekly_meta_v1',
    DEFAULT_REPORT_META
  );

  // Filters
  const [selectedAge, setSelectedAge] = useState<AgeGroup | 'all'>('all');
  const [selectedSentra, setSelectedSentra] = useState<SentraType | 'all'>('all');
  const [selectedTema, setSelectedTema] = useState<TemaType | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [onlyFavorites, setOnlyFavorites] = useState(false);

  // Modals & notifications
  const [detailActivity, setDetailActivity] = useState<PlayActivity | null>(null);
  const [formState, setFormState] = useState<{
    isOpen: boolean;
    mode: 'create' | 'edit' | 'duplicate';
    activity: PlayActivity | null;
  }>({ isOpen: false, mode: 'create', activity: null });
  const [isGenerateOpen, setIsGenerateOpen] = useState(false);
  const [dayPickerActivity, setDayPickerActivity] = useState<PlayActivity | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => setToastMessage(null), 2400);
  };

  const allActivities = useMemo(
    () => [...customActivities, ...INITIAL_ACTIVITIES],
    [customActivities]
  );

  const weeklyActivityIds = useMemo(
    () => new Set(weeklyEntries.map((e) => e.activityId)),
    [weeklyEntries]
  );

  const filteredActivities = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allActivities.filter((act) => {
      if (selectedAge !== 'all' && act.usia !== selectedAge) return false;
      if (selectedSentra !== 'all' && act.sentra !== selectedSentra) return false;
      if (selectedTema !== 'all' && act.tema !== selectedTema) return false;
      if (onlyFavorites && !favorites.includes(act.id)) return false;
      if (q) {
        const haystack = [
          act.namaKegiatan,
          act.sentra,
          act.tema,
          act.subTema,
          ...act.looseParts,
          ...act.tujuanCapaian.map((c) => c.deskripsi),
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [
    allActivities,
    selectedAge,
    selectedSentra,
    selectedTema,
    onlyFavorites,
    favorites,
    searchQuery,
  ]);

  const activeFilterSummary = useMemo(() => {
    const parts: string[] = [];
    parts.push(selectedAge === 'all' ? 'Semua Usia' : getAgeLabel(selectedAge));
    if (selectedSentra !== 'all') parts.push(selectedSentra);
    if (selectedTema !== 'all') parts.push(`Tema ${selectedTema}`);
    if (onlyFavorites) parts.push('Favorit');
    if (searchQuery.trim()) parts.push(`Kata kunci "${searchQuery.trim()}"`);
    return parts.join(' · ');
  }, [selectedAge, selectedSentra, selectedTema, onlyFavorites, searchQuery]);

  const hasActiveFilter =
    selectedAge !== 'all' ||
    selectedSentra !== 'all' ||
    selectedTema !== 'all' ||
    onlyFavorites ||
    searchQuery.trim().length > 0;

  const resetFilters = () => {
    setSelectedAge('all');
    setSelectedSentra('all');
    setSelectedTema('all');
    setOnlyFavorites(false);
    setSearchQuery('');
  };

  const handleToggleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleAddToWeekly = (activity: PlayActivity, hari: DayOfWeek) => {
    const newEntry: WeeklyEntry = {
      id: `wk-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      hari,
      activityId: activity.id,
      catatanGuru: '',
    };
    setWeeklyEntries((prev) => [...prev, newEntry]);
    setDayPickerActivity(null);
    showToast(`"${activity.namaKegiatan}" ditambahkan ke jadwal ${hari}.`);
  };

  const handleSaveCustomActivity = (saved: PlayActivity) => {
    setCustomActivities((prev) => {
      const exists = prev.some((a) => a.id === saved.id);
      if (exists) {
        return prev.map((a) => (a.id === saved.id ? saved : a));
      }
      return [saved, ...prev];
    });
    if (detailActivity?.id === saved.id) {
      setDetailActivity(saved);
    }
    showToast('Ide kegiatan tersimpan secara lokal di perangkat Anda.');
  };

  const handleDeleteCustomActivity = (id: string) => {
    setCustomActivities((prev) => prev.filter((a) => a.id !== id));
    setWeeklyEntries((prev) => prev.filter((w) => w.activityId !== id));
    showToast('Ide kegiatan dihapus dari penyimpanan lokal.');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900">
      <OfflineBanner />

      {/* Top Bar Contract: 1 row, 3 zones separated by gap-8 */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8 py-3.5">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              setActiveTab('bank');
            }}
            className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
          >
            SIKUR · Bank Ide PAUD
          </a>

          {/* Zone 2: Clean single-line text nav links */}
          <nav
            aria-label="Navigasi utama"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
          >
            <button
              type="button"
              onClick={() => setActiveTab('bank')}
              className={`py-1.5 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'bank'
                  ? 'border-emerald-600 text-slate-900 font-semibold'
                  : 'border-transparent hover:text-slate-900'
              }`}
            >
              Bank Ide
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('weekly')}
              className={`py-1.5 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'weekly'
                  ? 'border-emerald-600 text-slate-900 font-semibold'
                  : 'border-transparent hover:text-slate-900'
              }`}
            >
              Laporan Mingguan ({weeklyEntries.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('guide')}
              className={`py-1.5 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'guide'
                  ? 'border-emerald-600 text-slate-900 font-semibold'
                  : 'border-transparent hover:text-slate-900'
              }`}
            >
              Panduan Loose Parts
            </button>
          </nav>

          {/* Zone 3: Single primary action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() =>
                setFormState({ isOpen: true, mode: 'create', activity: null })
              }
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              Tambah Ide
            </button>
          </div>
        </div>

        {/* Mobile navigation row */}
        <nav
          aria-label="Navigasi seluler"
          className="flex md:hidden items-center gap-4 overflow-x-auto border-t border-slate-100 px-4 py-2 text-xs font-medium text-slate-600"
        >
          <button
            type="button"
            onClick={() => setActiveTab('bank')}
            className={`py-1 border-b-2 whitespace-nowrap shrink-0 ${
              activeTab === 'bank'
                ? 'border-emerald-600 text-slate-900 font-semibold'
                : 'border-transparent'
            }`}
          >
            Bank Ide
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('weekly')}
            className={`py-1 border-b-2 whitespace-nowrap shrink-0 ${
              activeTab === 'weekly'
                ? 'border-emerald-600 text-slate-900 font-semibold'
                : 'border-transparent'
            }`}
          >
            Laporan Mingguan ({weeklyEntries.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('guide')}
            className={`py-1 border-b-2 whitespace-nowrap shrink-0 ${
              activeTab === 'guide'
                ? 'border-emerald-600 text-slate-900 font-semibold'
                : 'border-transparent'
            }`}
          >
            Panduan Loose Parts
          </button>
        </nav>
      </header>

      {/* Main Content */}
      <main id="top" className="mx-auto w-full max-w-7xl flex-1 px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'bank' && (
          <div className="space-y-6">
            {/* Hero / Workspace Intro + Export & PWA Install */}
            <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 border-b border-slate-200 pb-6">
              <div className="max-w-2xl">
                <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 text-balance">
                  Bank Ide Tema &amp; Sentra Kegiatan Bermain PAUD
                </h1>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Kurasi kegiatan main berbasis <span className="font-medium text-slate-800">loose parts</span> dan Kurikulum Merdeka TK untuk <span className="font-medium text-slate-800">Kelompok A (4–5 Tahun)</span> dan <span className="font-medium text-slate-800">Kelompok B (5–6 Tahun)</span> di sikur-v2.vercel.app. Saring sesuai kelompok usia, salin langkah lengkapnya, dan ekspor laporan mingguan dalam format PDF maupun Excel kapan saja termasuk saat offline.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <PWAInstallButton />
                <button
                  type="button"
                  onClick={() => setIsGenerateOpen(true)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-600 bg-emerald-50 px-3.5 py-2 text-xs font-semibold text-emerald-800 hover:bg-emerald-100 transition-colors whitespace-nowrap shrink-0"
                >
                  <Lightbulb className="h-4 w-4" aria-hidden="true" />
                  Generate Ide
                </button>
                <button
                  type="button"
                  onClick={() => {
                    exportActivitiesToCSV(
                      filteredActivities,
                      `bank-ide-paud-sikur-v2-${selectedAge}.csv`
                    );
                    showToast(
                      `${filteredActivities.length} ide diekspor ke CSV siap unggah ke sikur-v2.vercel.app.`
                    );
                  }}
                  disabled={filteredActivities.length === 0}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 transition-colors whitespace-nowrap shrink-0"
                >
                  <FileDown className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                  Ekspor CSV (SIKUR)
                </button>
                <button
                  type="button"
                  onClick={() =>
                    exportActivitiesToExcel(
                      filteredActivities,
                      `bank-ide-paud-${selectedAge}.xlsx`
                    )
                  }
                  disabled={filteredActivities.length === 0}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 transition-colors whitespace-nowrap shrink-0"
                >
                  <FileSpreadsheet className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                  Ekspor Excel
                </button>
                <button
                  type="button"
                  onClick={() =>
                    exportActivitiesToPDF(filteredActivities, activeFilterSummary)
                  }
                  disabled={filteredActivities.length === 0}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800 disabled:opacity-40 transition-colors whitespace-nowrap shrink-0"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  Ekspor PDF
                </button>
              </div>
            </section>

            {/* Age Group Segmented Filter + Secondary Filters */}
            <section aria-label="Filter kegiatan bermain" className="space-y-4">
              {/* Primary Filter: Usia */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-1.5 overflow-x-auto rounded-xl border border-slate-200 bg-slate-100/80 p-1">
                  <button
                    type="button"
                    onClick={() => setSelectedAge('all')}
                    className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      selectedAge === 'all'
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Semua Usia
                  </button>
                  {AGE_GROUPS.map((ag) => (
                    <button
                      key={ag.value}
                      type="button"
                      onClick={() => setSelectedAge(ag.value)}
                      className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                        selectedAge === ag.value
                          ? 'bg-emerald-600 text-white shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {ag.label}
                    </button>
                  ))}
                </div>

                <p className="font-mono-tabular text-xs text-slate-500 whitespace-nowrap shrink-0">
                  Menampilkan <span className="font-semibold text-slate-900">{filteredActivities.length}</span> dari{' '}
                  {allActivities.length} ide
                </p>
              </div>

              {/* Search & Sentra/Tema dropdowns */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3">
                <div className="relative lg:col-span-5">
                  <Search
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    aria-label="Cari kegiatan, bahan loose parts, atau tujuan capaian"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Cari nama kegiatan, bahan loose parts, atau capaian..."
                    className="w-full rounded-lg border border-slate-300 bg-white py-2.5 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none"
                  />
                </div>

                <div className="lg:col-span-3">
                  <select
                    aria-label="Filter Sentra atau Area Bermain"
                    value={selectedSentra}
                    onChange={(e) =>
                      setSelectedSentra(e.target.value as SentraType | 'all')
                    }
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-800 focus:border-emerald-600 focus:outline-none"
                  >
                    <option value="all">Semua Sentra / Area Bermain</option>
                    {SENTRA_LIST.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="lg:col-span-2">
                  <select
                    aria-label="Filter Tema Terkait"
                    value={selectedTema}
                    onChange={(e) =>
                      setSelectedTema(e.target.value as TemaType | 'all')
                    }
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-800 focus:border-emerald-600 focus:outline-none"
                  >
                    <option value="all">Semua Tema</option>
                    {TEMA_LIST.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="lg:col-span-2 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setOnlyFavorites((prev) => !prev)}
                    aria-pressed={onlyFavorites}
                    className={`flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg border px-3 py-2.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                      onlyFavorites
                        ? 'border-emerald-600 bg-emerald-50 text-emerald-800'
                        : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <Bookmark
                      className="h-3.5 w-3.5"
                      fill={onlyFavorites ? 'currentColor' : 'none'}
                      aria-hidden="true"
                    />
                    Favorit ({favorites.length})
                  </button>

                  {hasActiveFilter && (
                    <button
                      type="button"
                      onClick={resetFilters}
                      title="Reset semua filter"
                      aria-label="Reset semua filter"
                      className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white p-2.5 text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                    >
                      <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
            </section>

            {/* Activity Grid or Empty State */}
            {filteredActivities.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
                <p className="font-display text-lg font-semibold text-slate-900">
                  Tidak ada kegiatan yang cocok dengan filter saat ini
                </p>
                <p className="mt-1.5 text-sm text-slate-600">
                  Coba ubah kata kunci pencarian atau tampilkan semua kelompok usia dan sentra.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-5 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
                >
                  Tampilkan Semua Kegiatan
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                {filteredActivities.map((act) => (
                  <ActivityCard
                    key={act.id}
                    activity={act}
                    isFavorite={favorites.includes(act.id)}
                    isInWeekly={weeklyActivityIds.has(act.id)}
                    onToggleFavorite={handleToggleFavorite}
                    onOpenDetail={(item) => setDetailActivity(item)}
                    onQuickAddWeekly={(item) => setDayPickerActivity(item)}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'weekly' && (
          <WeeklyPlannerView
            activities={allActivities}
            entries={weeklyEntries}
            meta={reportMeta}
            onUpdateMeta={setReportMeta}
            onAddEntry={(activityId, hari) => {
              const act = allActivities.find((a) => a.id === activityId);
              if (act) handleAddToWeekly(act, hari);
            }}
            onRemoveEntry={(entryId) => {
              setWeeklyEntries((prev) => prev.filter((e) => e.id !== entryId));
              showToast('Kegiatan dihapus dari jadwal mingguan.');
            }}
            onUpdateEntryDay={(entryId, hari) =>
              setWeeklyEntries((prev) =>
                prev.map((e) => (e.id === entryId ? { ...e, hari } : e))
              )
            }
            onUpdateEntryNote={(entryId, catatanGuru) =>
              setWeeklyEntries((prev) =>
                prev.map((e) => (e.id === entryId ? { ...e, catatanGuru } : e))
              )
            }
            onClearWeekly={() => {
              setWeeklyEntries([]);
              showToast('Jadwal mingguan dikosongkan.');
            }}
            onBrowseActivities={() => setActiveTab('bank')}
          />
        )}

        {activeTab === 'guide' && (
          <LoosePartsGuideView
            allActivities={allActivities}
            onImportActivities={(imported) => {
              setCustomActivities((prev) => [...imported, ...prev]);
              showToast(`${imported.length} ide kegiatan berhasil diimpor dari CSV.`);
            }}
          />
        )}
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-slate-200 bg-white py-5 mt-12">
        <div className="mx-auto flex max-w-7xl flex-col sm:flex-row items-center justify-between gap-2 px-4 sm:px-6 lg:px-8 text-xs text-slate-500">
          <p>Bank Ide Tema &amp; Sentra Kegiatan Bermain PAUD · Modul Pendukung SIKUR v2</p>
          <p>Penyimpanan Lokal &amp; Mode Offline Siap Pakai</p>
        </div>
      </footer>

      {/* Detail Modal */}
      <ActivityDetailModal
        activity={detailActivity}
        onClose={() => setDetailActivity(null)}
        onAddToWeekly={handleAddToWeekly}
        onDuplicateOrEdit={(act, mode) => {
          setDetailActivity(null);
          setFormState({ isOpen: true, mode, activity: act });
        }}
        onDeleteCustom={handleDeleteCustomActivity}
      />

      {/* Create / Edit / Duplicate Form Modal */}
      <ActivityFormModal
        isOpen={formState.isOpen}
        mode={formState.mode}
        initialActivity={formState.activity}
        onClose={() =>
          setFormState({ isOpen: false, mode: 'create', activity: null })
        }
        onSave={handleSaveCustomActivity}
      />

      {/* Generate Activity Modal */}
      <GenerateActivityModal
        isOpen={isGenerateOpen}
        defaultAge={selectedAge === 'all' ? '4-5' : selectedAge}
        onClose={() => setIsGenerateOpen(false)}
        onSaveGenerated={(generatedList) => {
          setCustomActivities((prev) => [...generatedList, ...prev]);
          showToast(
            `${generatedList.length} ide kegiatan baru berhasil ditambahkan ke Bank Tema.`
          );
        }}
      />

      {/* Quick Day Picker Modal when clicking + Mingguan on a card */}
      {dayPickerActivity && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="day-picker-title"
          onClick={() => setDayPickerActivity(null)}
        >
          <div
            className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-medium text-emerald-700">
                  Jadwalkan ke Laporan Mingguan
                </p>
                <h3
                  id="day-picker-title"
                  className="mt-1 font-display text-lg font-bold text-slate-900"
                >
                  {dayPickerActivity.namaKegiatan}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setDayPickerActivity(null)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                aria-label="Tutup pemilih hari"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-3 text-xs text-slate-600">
              Pilih hari pelaksanaan untuk kegiatan ini:
            </p>
            <div className="mt-3 grid grid-cols-5 gap-2">
              {DAYS_OF_WEEK.map((day) => (
                <button
                  key={day}
                  type="button"
                  onClick={() => handleAddToWeekly(dayPickerActivity, day)}
                  className="rounded-lg border border-slate-200 bg-slate-50 py-2.5 text-xs font-semibold text-slate-800 hover:border-emerald-600 hover:bg-emerald-600 hover:text-white transition-colors"
                >
                  {day}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-xs font-medium text-white shadow-lg"
        >
          <Check className="h-4 w-4 text-emerald-400 shrink-0" aria-hidden="true" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
