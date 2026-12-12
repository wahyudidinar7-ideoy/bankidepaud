import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import * as XLSX from 'xlsx';
import {
  AgeGroup,
  CapaianElement,
  DAYS_OF_WEEK,
  PlayActivity,
  SENTRA_LIST,
  SentraType,
  TEMA_LIST,
  TemaType,
  WeeklyEntry,
  WeeklyReportMeta,
  getAgeLabel,
} from '../types/paud';

const SIKUR_CSV_HEADERS = [
  'No',
  'Nama Kegiatan Main',
  'Kelompok Usia',
  'Sentra / Area',
  'Tema',
  'Subtema',
  'Durasi (Menit)',
  'Alat & Bahan Loose Parts',
  'Tujuan Capaian Anak',
  'Langkah-langkah Ringkas',
  'Pertanyaan Pemantik',
];

function csvEscapeCell(value: string | number): string {
  const normalized = String(value ?? '').replace(/\r\n/g, '\n').replace(/\r/g, '\n');
  return `"${normalized.replace(/"/g, '""')}"`;
}

export function formatActivitiesToSikurCSV(activities: PlayActivity[]): string {
  const headerRow = SIKUR_CSV_HEADERS.map(csvEscapeCell).join(',');
  const dataRows = activities.map((act, index) => {
    const rowValues = [
      index + 1,
      act.namaKegiatan,
      getAgeLabel(act.usia),
      act.sentra,
      act.tema,
      act.subTema,
      act.durasiMenit,
      act.looseParts.map((lp, i) => `${i + 1}. ${lp}`).join('\n'),
      act.tujuanCapaian.map((tc) => `[${tc.elemen}] ${tc.deskripsi}`).join('\n'),
      act.langkahRingkas.map((l) => `${l.tahap}: ${l.instruksi}`).join('\n'),
      act.pertanyaanPemantik.join('\n'),
    ];
    return rowValues.map(csvEscapeCell).join(',');
  });

  return '\uFEFF' + [headerRow, ...dataRows].join('\r\n');
}

export function exportActivitiesToCSV(
  activities: PlayActivity[],
  filename = 'bank-ide-paud-sikur-v2.csv'
): void {
  const csvContent = formatActivitiesToSikurCSV(activities);
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function parseCSVRows(raw: string): string[][] {
  const text = raw.replace(/^\uFEFF/, '');
  const rows: string[][] = [];
  let row: string[] = [];
  let field = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        field += ch;
      }
    } else {
      if (ch === '"') {
        inQuotes = true;
      } else if (ch === ',') {
        row.push(field);
        field = '';
      } else if (ch === '\r') {
        if (text[i + 1] === '\n') i++;
        row.push(field);
        rows.push(row);
        row = [];
        field = '';
      } else if (ch === '\n') {
        row.push(field);
        rows.push(row);
        row = [];
        field = '';
      } else {
        field += ch;
      }
    }
  }

  if (field.length > 0 || row.length > 0) {
    row.push(field);
    rows.push(row);
  }

  return rows.filter((r) => r.some((cell) => cell.trim().length > 0));
}

export function parseSikurCSV(csvText: string): PlayActivity[] {
  const rows = parseCSVRows(csvText);
  if (rows.length < 2) return [];

  const header = rows[0].map((h) => h.trim().toLowerCase());
  const colIndex = (name: string, fallbackIdx: number) => {
    const idx = header.indexOf(name.toLowerCase());
    return idx >= 0 ? idx : fallbackIdx;
  };

  const idxNama = colIndex('Nama Kegiatan Main', 1);
  const idxUsia = colIndex('Kelompok Usia', 2);
  const idxSentra = colIndex('Sentra / Area', 3);
  const idxTema = colIndex('Tema', 4);
  const idxSubtema = colIndex('Subtema', 5);
  const idxDurasi = colIndex('Durasi (Menit)', 6);
  const idxLooseParts = colIndex('Alat & Bahan Loose Parts', 7);
  const idxCapaian = colIndex('Tujuan Capaian Anak', 8);
  const idxLangkah = colIndex('Langkah-langkah Ringkas', 9);
  const idxPemantik = colIndex('Pertanyaan Pemantik', 10);

  const now = Date.now();
  return rows
    .slice(1)
    .map((cols, rowIdx): PlayActivity | null => {
      const namaKegiatan = (cols[idxNama] ?? '').trim();
      if (!namaKegiatan) return null;

      const usiaRaw = (cols[idxUsia] ?? '').toLowerCase();
      const usia: AgeGroup =
        usiaRaw.includes('5–6') || usiaRaw.includes('5-6') || usiaRaw.includes('kelompok b')
          ? '5-6'
          : '4-5';

      const sentraRaw = (cols[idxSentra] ?? '').trim();
      const sentra: SentraType =
        SENTRA_LIST.find((s) => s.toLowerCase() === sentraRaw.toLowerCase()) ??
        SENTRA_LIST[0];

      const temaRaw = (cols[idxTema] ?? '').trim();
      const tema: TemaType =
        TEMA_LIST.find((t) => t.toLowerCase() === temaRaw.toLowerCase()) ??
        TEMA_LIST[0];

      const subTema = (cols[idxSubtema] ?? '').trim() || 'Eksplorasi Tema';
      const durasiParsed = parseInt((cols[idxDurasi] ?? '45').trim(), 10);
      const durasiMenit = Number.isFinite(durasiParsed) && durasiParsed > 0 ? durasiParsed : 45;

      const looseParts = (cols[idxLooseParts] ?? '')
        .split(/\r?\n/)
        .map((line) => line.replace(/^\s*\d+\.\s*/, '').trim())
        .filter(Boolean);

      const capaianLines = (cols[idxCapaian] ?? '')
        .split(/\r?\n/)
        .map((l) => l.trim())
        .filter(Boolean);
      const tujuanCapaian = capaianLines.map((line) => {
        const match = line.match(/^\[([^\]]+)\]\s*(.*)$/);
        const rawElem = match?.[1]?.trim() ?? '';
        const elemen: CapaianElement =
          rawElem === 'Nilai Agama & Budi Pekerti' ||
          rawElem === 'Jati Diri' ||
          rawElem === 'Dasar Literasi & STEAM'
            ? rawElem
            : 'Dasar Literasi & STEAM';
        return {
          elemen,
          deskripsi: (match?.[2] ?? line).trim(),
        };
      });

      const langkahLines = (cols[idxLangkah] ?? '')
        .split(/\r?\n/)
        .map((l) => l.trim())
        .filter(Boolean);
      const tahapan: Array<'Pembukaan' | 'Inti' | 'Refleksi'> = [
        'Pembukaan',
        'Inti',
        'Refleksi',
      ];
      const langkahRingkas = tahapan.map((tahap, stepIdx) => {
        const matched = langkahLines.find((l) =>
          l.toLowerCase().startsWith(tahap.toLowerCase() + ':')
        );
        const rawLine = matched ?? langkahLines[stepIdx] ?? '';
        const instruksi = rawLine.replace(/^(Pembukaan|Inti|Refleksi)\s*:\s*/i, '').trim();
        return {
          tahap,
          instruksi: instruksi || '-',
        };
      });

      const pertanyaanPemantik = (cols[idxPemantik] ?? '')
        .split(/\r?\n/)
        .map((q) => q.replace(/^[-•"]\s*/, '').replace(/"$/, '').trim())
        .filter(Boolean);

      return {
        id: `csv-${now}-${rowIdx}`,
        namaKegiatan,
        sentra,
        tema,
        subTema,
        usia,
        durasiMenit,
        looseParts: looseParts.length > 0 ? looseParts : ['Bahan loose parts sesuai sentra'],
        tujuanCapaian:
          tujuanCapaian.length > 0
            ? tujuanCapaian
            : [{ elemen: 'Dasar Literasi & STEAM', deskripsi: 'Anak bereksplorasi aktif saat bermain.' }],
        langkahRingkas,
        pertanyaanPemantik,
        isCustom: true,
      };
    })
    .filter((item): item is PlayActivity => item !== null);
}

export function formatActivityCopyText(activity: PlayActivity): string {
  const lines: string[] = [
    `NAMA KEGIATAN MAIN: ${activity.namaKegiatan}`,
    `Sentra / Area: ${activity.sentra}`,
    `Tema / Subtema: ${activity.tema} — ${activity.subTema}`,
    `Kelompok Usia: ${getAgeLabel(activity.usia)} (${activity.durasiMenit} menit)`,
    ``,
    `ALAT & BAHAN LOOSE PARTS:`,
    ...activity.looseParts.map((item, idx) => `${idx + 1}. ${item}`),
    ``,
    `TUJUAN CAPAIAN ANAK:`,
    ...activity.tujuanCapaian.map((tp) => `- [${tp.elemen}] ${tp.deskripsi}`),
    ``,
    `LANGKAH-LANGKAH RINGKAS:`,
    ...activity.langkahRingkas.map((st, idx) => `${idx + 1}. ${st.tahap}: ${st.instruksi}`),
  ];

  if (activity.pertanyaanPemantik.length > 0) {
    lines.push(``);
    lines.push(`PERTANYAAN PEMANTIK:`);
    activity.pertanyaanPemantik.forEach((q) => lines.push(`- "${q}"`));
  }

  return lines.join('\n');
}

export function formatWeeklyCopyText(
  entries: WeeklyEntry[],
  activities: PlayActivity[],
  meta: WeeklyReportMeta
): string {
  const activityMap = new Map(activities.map((a) => [a.id, a]));
  const lines: string[] = [
    `LAPORAN KEGIATAN BERMAIN MINGGUAN PAUD`,
    `Satuan PAUD: ${meta.namaSatuan}`,
    `Kelompok Usia: ${meta.kelompokUsia} | Semester: ${meta.semester} | ${meta.mingguKe}`,
    `Tema Mingguan: ${meta.temaMingguan} | Tahun Ajaran: ${meta.tahunAjaran}`,
    `Guru Kelas: ${meta.namaGuru}`,
    `============================================================`,
    ``,
  ];

  DAYS_OF_WEEK.forEach((day) => {
    const dayEntries = entries.filter((e) => e.hari === day);
    lines.push(`HARI: ${day.toUpperCase()}`);
    if (dayEntries.length === 0) {
      lines.push(`- Belum ada kegiatan dijadwalkan.`);
    } else {
      dayEntries.forEach((entry, idx) => {
        const act = activityMap.get(entry.activityId);
        if (!act) return;
        lines.push(`${idx + 1}. ${act.namaKegiatan} (${act.sentra} · ${getAgeLabel(act.usia)})`);
        lines.push(`   Tema: ${act.tema} (${act.subTema})`);
        lines.push(`   Loose Parts: ${act.looseParts.join(', ')}`);
        lines.push(
          `   Capaian: ${act.tujuanCapaian.map((c) => `[${c.elemen}] ${c.deskripsi}`).join(' | ')}`
        );
        lines.push(
          `   Langkah: ${act.langkahRingkas.map((s) => `${s.tahap}: ${s.instruksi}`).join(' -> ')}`
        );
        if (entry.catatanGuru?.trim()) {
          lines.push(`   Catatan Guru: ${entry.catatanGuru.trim()}`);
        }
      });
    }
    lines.push(``);
  });

  return lines.join('\n');
}

export function exportActivitiesToExcel(
  activities: PlayActivity[],
  filename = 'bank-ide-paud-loose-parts.xlsx'
): void {
  const rows = activities.map((act, index) => ({
    No: index + 1,
    'Nama Kegiatan Main': act.namaKegiatan,
    'Kelompok Usia': getAgeLabel(act.usia),
    'Sentra / Area': act.sentra,
    Tema: act.tema,
    Subtema: act.subTema,
    'Durasi (Menit)': act.durasiMenit,
    'Alat & Bahan Loose Parts': act.looseParts.map((lp, i) => `${i + 1}. ${lp}`).join('\n'),
    'Tujuan Capaian Anak': act.tujuanCapaian
      .map((tc) => `[${tc.elemen}] ${tc.deskripsi}`)
      .join('\n'),
    'Langkah-langkah Ringkas': act.langkahRingkas
      .map((l) => `${l.tahap}: ${l.instruksi}`)
      .join('\n'),
    'Pertanyaan Pemantik': act.pertanyaanPemantik.join('\n'),
  }));

  const worksheet = XLSX.utils.json_to_sheet(rows);
  worksheet['!cols'] = [
    { wch: 5 },
    { wch: 36 },
    { wch: 22 },
    { wch: 26 },
    { wch: 22 },
    { wch: 22 },
    { wch: 14 },
    { wch: 42 },
    { wch: 46 },
    { wch: 50 },
    { wch: 38 },
  ];

  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Bank Ide PAUD');
  XLSX.writeFile(workbook, filename);
}

export function exportWeeklyToExcel(
  entries: WeeklyEntry[],
  activities: PlayActivity[],
  meta: WeeklyReportMeta
): void {
  const activityMap = new Map(activities.map((a) => [a.id, a]));
  const orderedEntries = DAYS_OF_WEEK.flatMap((day) =>
    entries.filter((e) => e.hari === day)
  );

  const headerInfo = [
    ['LAPORAN RENCANA & KEGIATAN BERMAIN MINGGUAN PAUD'],
    ['Satuan PAUD', meta.namaSatuan, '', 'Semester / Minggu', `${meta.semester} / ${meta.mingguKe}`],
    ['Kelompok Usia', meta.kelompokUsia, '', 'Tahun Ajaran', meta.tahunAjaran],
    ['Tema Mingguan', meta.temaMingguan, '', 'Tanggal Laporan', meta.tanggalLaporan],
    ['Guru Kelas', meta.namaGuru, '', 'Kepala Satuan', meta.namaKepala],
    [],
    [
      'No',
      'Hari',
      'Nama Kegiatan Main',
      'Sentra / Area',
      'Usia',
      'Tema & Subtema',
      'Alat & Bahan Loose Parts',
      'Tujuan Capaian Anak',
      'Langkah-langkah Ringkas',
      'Catatan / Refleksi Guru',
    ],
  ];

  const dataRows = orderedEntries.map((entry, idx) => {
    const act = activityMap.get(entry.activityId);
    if (!act) return [idx + 1, entry.hari, '-', '-', '-', '-', '-', '-', '-', '-'];
    return [
      idx + 1,
      entry.hari,
      act.namaKegiatan,
      act.sentra,
      getAgeLabel(act.usia),
      `${act.tema} (${act.subTema})`,
      act.looseParts.map((lp, i) => `${i + 1}. ${lp}`).join('\n'),
      act.tujuanCapaian.map((tc) => `[${tc.elemen}] ${tc.deskripsi}`).join('\n'),
      act.langkahRingkas.map((l) => `${l.tahap}: ${l.instruksi}`).join('\n'),
      entry.catatanGuru || '-',
    ];
  });

  const sheet1 = XLSX.utils.aoa_to_sheet([...headerInfo, ...dataRows]);
  sheet1['!cols'] = [
    { wch: 5 },
    { wch: 10 },
    { wch: 32 },
    { wch: 24 },
    { wch: 20 },
    { wch: 24 },
    { wch: 38 },
    { wch: 42 },
    { wch: 46 },
    { wch: 26 },
  ];

  // Sheet 2: Consolidated Loose Parts Checklist
  const loosePartsMap = new Map<string, Set<string>>();
  orderedEntries.forEach((entry) => {
    const act = activityMap.get(entry.activityId);
    if (!act) return;
    act.looseParts.forEach((lp) => {
      const key = lp.trim();
      if (!loosePartsMap.has(key)) loosePartsMap.set(key, new Set());
      loosePartsMap.get(key)?.add(entry.hari);
    });
  });

  const lpRows = Array.from(loosePartsMap.entries()).map(([bahan, days], idx) => ({
    No: idx + 1,
    'Alat & Bahan Loose Parts': bahan,
    'Digunakan Pada Hari': Array.from(days).join(', '),
    'Status Ketersediaan': '[ ] Siap',
  }));

  const sheet2 = XLSX.utils.json_to_sheet(
    lpRows.length > 0
      ? lpRows
      : [{ No: '-', 'Alat & Bahan Loose Parts': 'Belum ada kegiatan dipilih', 'Digunakan Pada Hari': '-', 'Status Ketersediaan': '-' }]
  );
  sheet2['!cols'] = [{ wch: 6 }, { wch: 48 }, { wch: 28 }, { wch: 18 }];

  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, sheet1, 'Laporan Mingguan');
  XLSX.utils.book_append_sheet(workbook, sheet2, 'Rekap Loose Parts');

  const safeWeek = meta.mingguKe.replace(/[^a-zA-Z0-9-_]/g, '-').toLowerCase();
  XLSX.writeFile(workbook, `laporan-mingguan-paud-${safeWeek || 'rppm'}.xlsx`);
}

export function exportActivitiesToPDF(
  activities: PlayActivity[],
  filterSummary: string
): void {
  const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.setTextColor(15, 23, 42);
  doc.text('BANK IDE TEMA & SENTRA KEGIATAN BERMAIN PAUD', 14, 15);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(71, 85, 105);
  doc.text(`Filter Aktif: ${filterSummary}  |  Total Kegiatan: ${activities.length}`, 14, 21);

  autoTable(doc, {
    startY: 26,
    head: [[
      'No',
      'Nama Kegiatan Main & Sentra',
      'Usia & Tema',
      'Alat & Bahan Loose Parts',
      'Tujuan Capaian Anak',
      'Langkah-langkah Ringkas',
    ]],
    body: activities.map((act, idx) => [
      String(idx + 1),
      `${act.namaKegiatan}\n(${act.sentra})`,
      `${getAgeLabel(act.usia)}\n${act.tema}\nSubtema: ${act.subTema}`,
      act.looseParts.map((lp, i) => `${i + 1}. ${lp}`).join('\n'),
      act.tujuanCapaian.map((tc) => `[${tc.elemen}] ${tc.deskripsi}`).join('\n\n'),
      act.langkahRingkas.map((l) => `${l.tahap}: ${l.instruksi}`).join('\n'),
    ]),
    styles: {
      fontSize: 7.5,
      cellPadding: 2.5,
      valign: 'top',
      textColor: [15, 23, 42],
      lineColor: [226, 232, 240],
      lineWidth: 0.2,
    },
    headStyles: {
      fillColor: [5, 150, 105],
      textColor: [255, 255, 255],
      fontStyle: 'bold',
      fontSize: 8,
    },
    alternateRowStyles: {
      fillColor: [248, 250, 252],
    },
    columnStyles: {
      0: { cellWidth: 9, halign: 'center' },
      1: { cellWidth: 48 },
      2: { cellWidth: 36 },
      3: { cellWidth: 54 },
      4: { cellWidth: 58 },
      5: { cellWidth: 64 },
    },
    margin: { left: 14, right: 14, bottom: 16 },
    didDrawPage: (data) => {
      const pageCount = doc.getNumberOfPages();
      doc.setFontSize(8);
      doc.setTextColor(100, 116, 139);
      doc.text(
        `SIKUR v2 · Bank Ide PAUD Loose Parts — Halaman ${data.pageNumber} dari ${pageCount}`,
        14,
        doc.internal.pageSize.getHeight() - 7
      );
    },
  });

  doc.save('bank-ide-kegiatan-paud.pdf');
}

export function exportWeeklyToPDF(
  entries: WeeklyEntry[],
  activities: PlayActivity[],
  meta: WeeklyReportMeta
): void {
  const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });
  const activityMap = new Map(activities.map((a) => [a.id, a]));
  const orderedEntries = DAYS_OF_WEEK.flatMap((day) =>
    entries.filter((e) => e.hari === day)
  );

  // Header
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.setTextColor(15, 23, 42);
  doc.text('LAPORAN KEGIATAN BERMAIN MINGGUAN PAUD', 14, 15);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(51, 65, 85);
  doc.text(`Satuan PAUD : ${meta.namaSatuan}`, 14, 22);
  doc.text(`Kelompok Usia : ${meta.kelompokUsia}`, 14, 27);
  doc.text(`Tema Mingguan : ${meta.temaMingguan}`, 14, 32);

  doc.text(`Semester / Minggu : ${meta.semester} / ${meta.mingguKe}`, 160, 22);
  doc.text(`Tahun Ajaran : ${meta.tahunAjaran}`, 160, 27);
  doc.text(`Guru Kelas : ${meta.namaGuru}`, 160, 32);

  autoTable(doc, {
    startY: 37,
    head: [[
      'Hari',
      'Nama Kegiatan Main & Sentra',
      'Usia & Tema',
      'Alat & Bahan Loose Parts',
      'Tujuan Capaian Anak',
      'Langkah Ringkas & Catatan',
    ]],
    body: orderedEntries.map((entry) => {
      const act = activityMap.get(entry.activityId);
      if (!act) return [entry.hari, '-', '-', '-', '-', '-'];
      const langkah = act.langkahRingkas.map((l) => `${l.tahap}: ${l.instruksi}`).join('\n');
      const catatan = entry.catatanGuru?.trim() ? `\nCatatan: ${entry.catatanGuru.trim()}` : '';
      return [
        entry.hari,
        `${act.namaKegiatan}\n(${act.sentra})`,
        `${getAgeLabel(act.usia)}\n${act.tema}\n${act.subTema}`,
        act.looseParts.map((lp, i) => `${i + 1}. ${lp}`).join('\n'),
        act.tujuanCapaian.map((tc) => `[${tc.elemen}] ${tc.deskripsi}`).join('\n\n'),
        `${langkah}${catatan}`,
      ];
    }),
    styles: {
      fontSize: 7.5,
      cellPadding: 2.5,
      valign: 'top',
      textColor: [15, 23, 42],
      lineColor: [226, 232, 240],
      lineWidth: 0.2,
    },
    headStyles: {
      fillColor: [5, 150, 105],
      textColor: [255, 255, 255],
      fontStyle: 'bold',
      fontSize: 8,
    },
    alternateRowStyles: {
      fillColor: [248, 250, 252],
    },
    columnStyles: {
      0: { cellWidth: 18, fontStyle: 'bold' },
      1: { cellWidth: 46 },
      2: { cellWidth: 34 },
      3: { cellWidth: 52 },
      4: { cellWidth: 56 },
      5: { cellWidth: 63 },
    },
    margin: { left: 14, right: 14, bottom: 20 },
  });

  // Signature block
  const finalY = (doc as unknown as { lastAutoTable?: { finalY?: number } }).lastAutoTable?.finalY ?? 150;
  const pageHeight = doc.internal.pageSize.getHeight();
  let sigY = finalY + 10;
  if (sigY + 28 > pageHeight) {
    doc.addPage();
    sigY = 22;
  }

  doc.setFontSize(9);
  doc.setTextColor(15, 23, 42);
  doc.text('Mengetahui,', 24, sigY);
  doc.text('Kepala Satuan PAUD', 24, sigY + 5);
  doc.text(`(${meta.namaKepala || '....................................'})`, 24, sigY + 23);

  doc.text(`${meta.tanggalLaporan || '....................'}`, 210, sigY);
  doc.text('Guru Kelas / Pendidik PAUD', 210, sigY + 5);
  doc.text(`(${meta.namaGuru || '....................................'})`, 210, sigY + 23);

  const safeWeek = meta.mingguKe.replace(/[^a-zA-Z0-9-_]/g, '-').toLowerCase();
  doc.save(`laporan-mingguan-paud-${safeWeek || 'rppm'}.pdf`);
}
