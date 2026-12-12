import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import * as XLSX from 'xlsx';
import {
  DAYS_OF_WEEK,
  PlayActivity,
  WeeklyEntry,
  WeeklyReportMeta,
  getAgeLabel,
} from '../types/paud';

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
