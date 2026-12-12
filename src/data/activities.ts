import { PlayActivity } from '../types/paud';

export const INITIAL_ACTIVITIES: PlayActivity[] = [
  // ======================== KELOMPOK A · USIA 4–5 TAHUN (TK A) ========================
  {
    id: 'act-45-07',
    namaKegiatan: 'Merancang Denah Rumah Adat & Kain Nusantara',
    sentra: 'Sentra Balok & Konstruksi',
    tema: 'Aku Cinta Indonesia',
    subTema: 'Rumah Adat Nusantara',
    usia: '4-5',
    durasiMenit: 45,
    looseParts: [
      'Balok unit kayu berbagai bentuk dan segitiga atap',
      'Potongan kain perca batik atau tenun aneka motif',
      'Stik es krim dan ranting kayu bersih',
      'Boneka kayu pasak ukuran sedang',
      'Kardus alas ukuran sedang untuk halaman rumah',
    ],
    tujuanCapaian: [
      {
        elemen: 'Nilai Agama & Budi Pekerti',
        deskripsi: 'Anak mengenal keberagaman rumah adat dan motif kain Nusantara sebagai kekayaan budaya bangsa yang patut dihargai.',
      },
      {
        elemen: 'Dasar Literasi & STEAM',
        deskripsi: 'Anak merancang struktur atap miring dan tiang penyangga seimbang serta membandingkan tinggi-rendah bangunan.',
      },
    ],
    langkahRingkas: [
      {
        tahap: 'Pembukaan',
        instruksi: 'Perlihatkan gambar 2–3 rumah adat Nusantara (Joglo, Gadang, Honai) dan diskusikan bentuk atap serta tiangnya.',
      },
      {
        tahap: 'Inti',
        instruksi: 'Anak membangun rumah adat versi kreasinya di atas alas kardus menggunakan balok, stik es krim, dan kain batik sebagai hiasan ruangan.',
      },
      {
        tahap: 'Refleksi',
        instruksi: 'Minta anak menceritakan bagian rumah yang dibuatnya dan bersama merapikan balok ke keranjang sesuai bentuknya.',
      },
    ],
    pertanyaanPemantik: [
      'Mengapa bentuk atap rumah adat buatanmu dibuat miring atau melengkung?',
      'Ruangan apa saja yang ada di dalam rumah yang kamu bangun?',
    ],
  },
  {
    id: 'act-45-08',
    namaKegiatan: 'Uji Benda Mengapung & Tenggelam dengan Perahu Kardus',
    sentra: 'Sentra Bahan Alam & Sains',
    tema: 'Aku Sayang Bumi',
    subTema: 'Air dan Energi Alam',
    usia: '4-5',
    durasiMenit: 45,
    looseParts: [
      'Baskom lebar atau bak air transparan',
      'Daun mangga, kulit jeruk, gabus, dan tutup botol',
      'Batu kali halus, koin logam, dan sendok kayu',
      'Karton susu bekas dibentuk perahu mini',
      'Kertas gambar untuk mencatat hasil uji',
    ],
    tujuanCapaian: [
      {
        elemen: 'Nilai Agama & Budi Pekerti',
        deskripsi: 'Anak mengenal air sebagai sumber kehidupan ciptaan Tuhan dan mempraktikkan cara memakai air secukupnya.',
      },
      {
        elemen: 'Dasar Literasi & STEAM',
        deskripsi: 'Anak membuat prediksi awal, menguji benda mengapung dan tenggelam, serta menghitung berapa batu yang mampu ditahan perahu karton.',
      },
    ],
    langkahRingkas: [
      {
        tahap: 'Pembukaan',
        instruksi: 'Kenalkan aturan main air dan ajak anak menebak apakah batu, daun, dan tutup botol akan tenggelam atau mengapung.',
      },
      {
        tahap: 'Inti',
        instruksi: 'Anak menguji benda satu per satu, lalu mencoba meletakkan muatan batu di atas perahu karton hingga batas keseimbangan.',
      },
      {
        tahap: 'Refleksi',
        instruksi: 'Anak mengelompokkan benda di nampan "Mengapung" dan "Tenggelam" serta menceritakan jumlah muatan perahunya.',
      },
    ],
    pertanyaanPemantik: [
      'Mengapa tutup botol mengapung sedangkan batu langsung turun ke dasar?',
      'Berapa buah batu yang bisa dimuat perahumu sebelum tenggelam?',
    ],
  },
  {
    id: 'act-45-09',
    namaKegiatan: 'Cetak Cap Pelepah Pisang & Pewarna Kunyit Berpola',
    sentra: 'Sentra Seni & Kreasi',
    tema: 'Aku Cinta Indonesia',
    subTema: 'Tanaman & Pewarna Alami',
    usia: '4-5',
    durasiMenit: 45,
    looseParts: [
      'Potongan pelepah pisang dan belimbing potong melintang',
      'Pasta pewarna alami dari kunyit, daun pandan, dan buah naga',
      'Kertas gambar A3 atau kain blacu kecil',
      'Bonggol sawi putih sebagai stempel kelopak bunga',
      'Nampan dangkal dan kuas bambu',
    ],
    tujuanCapaian: [
      {
        elemen: 'Jati Diri',
        deskripsi: 'Anak mengekspresikan ide kreatif dengan percaya diri melalui teknik cetak bahan alam bertekstur.',
      },
      {
        elemen: 'Dasar Literasi & STEAM',
        deskripsi: 'Anak menciptakan pola berulang (bunga-daun-bunga) menggunakan pewarna alami dan mengamati percampuran dua warna.',
      },
    ],
    langkahRingkas: [
      {
        tahap: 'Pembukaan',
        instruksi: 'Perlihatkan penampang pelepah pisang dan bonggol sawi, lalu ajak anak mencium aroma bahan pewarna alami.',
      },
      {
        tahap: 'Inti',
        instruksi: 'Anak mencelupkan pelepah pisang atau bonggol sawi ke pewarna alami lalu mencetak pola berulang membentuk bingkai atau taman bunga.',
      },
      {
        tahap: 'Refleksi',
        instruksi: 'Apresiasi pola dan kombinasi warna karya anak serta gantung karya di papan pamer kelas.',
      },
    ],
    pertanyaanPemantik: [
      'Apa yang terjadi saat warna kuning kunyit bertemu sedikit warna merah buah naga?',
      'Pola apa yang kamu ulang di sepanjang pinggiran kertasmu?',
    ],
  },
  {
    id: 'act-45-10',
    namaKegiatan: 'Warung Gizi Seimbang Nusantara di Sudut Dapur',
    sentra: 'Sentra Main Peran',
    tema: 'Bermain dan Bekerjasama',
    subTema: 'Makanan Sehat Bergizi',
    usia: '4-5',
    durasiMenit: 45,
    looseParts: [
      'Panci, wajan mini, dan spatula kayu aman',
      'Potongan kayu/spons aneka warna (lauk, sayur, buah)',
      'Daun pisang/kertas minyak sebagai alas saji dan piring anyaman',
      'Kartu menu bergambar dan kertas pesanan',
      'Biji kemiri atau pompom kain sebagai bakso/nasi',
    ],
    tujuanCapaian: [
      {
        elemen: 'Jati Diri',
        deskripsi: 'Anak berkolaborasi membagi peran (koki, pelayan, pelanggan) dengan sikap sabar menunggu giliran.',
      },
      {
        elemen: 'Nilai Agama & Budi Pekerti',
        deskripsi: 'Anak membiasakan berdoa sebelum makan, mengucapkan terima kasih, serta memilih menu sehat empat sehat.',
      },
    ],
    langkahRingkas: [
      {
        tahap: 'Pembukaan',
        instruksi: 'Diskusi tentang makanan bergizi seimbang (karbohidrat, sayur, lauk, buah) dan peran di warung makan.',
      },
      {
        tahap: 'Inti',
        instruksi: 'Anak mencatat pesanan sederhana, memasak bahan loose parts di wajan, menata piring saji, lalu melayani pembeli secara bergantian.',
      },
      {
        tahap: 'Refleksi',
        instruksi: 'Ajak anak menyebutkan komponen gizi dari menu buatannya dan merapikan peralatan dapur ke rak semula.',
      },
    ],
    pertanyaanPemantik: [
      'Sayur dan lauk apa saja yang ada di piring pesanan temanmu?',
      'Bagaimana caramu bekerja sama agar pesanan cepat selesai?',
    ],
  },
  {
    id: 'act-45-11',
    namaKegiatan: 'Klasifikasi & Grafik Benda Tutup Botol Warna',
    sentra: 'Sentra Persiapan',
    tema: 'Lingkungan Sekitarku',
    subTema: 'Warna & Jumlah di Sekitarku',
    usia: '4-5',
    durasiMenit: 40,
    looseParts: [
      'Tutup botol plastik warna merah, kuning, biru, dan hijau (30–40 buah)',
      'Papan grafik kolom sederhana dari kardus bergaris',
      'Jepitan kayu atau sendok takar',
      'Kartu angka 1–10 dari potongan kayu/karton',
      'Mangkuk sortir rotan',
    ],
    tujuanCapaian: [
      {
        elemen: 'Dasar Literasi & STEAM',
        deskripsi: 'Anak mengelompokkan benda berdasarkan warna, menyusunnya sejajar pada kolom grafik batang konkret, dan memasangkan lambang bilangan 1–10.',
      },
      {
        elemen: 'Jati Diri',
        deskripsi: 'Anak menunjukkan ketelitian dan tanggung jawab menyelesaikan pengelompokan hingga tuntas.',
      },
    ],
    langkahRingkas: [
      {
        tahap: 'Pembukaan',
        instruksi: 'Tunjukkan papan grafik kolom 4 warna dan ajak anak menaruh satu tutup botol di kolom warna yang sesuai.',
      },
      {
        tahap: 'Inti',
        instruksi: 'Anak menyortir tutup botol dari mangkuk ke kolom grafik, menghitung jumlah tiap kolom, lalu meletakkan kartu angka yang tepat di atasnya.',
      },
      {
        tahap: 'Refleksi',
        instruksi: 'Bandingkan bersama kolom mana yang paling tinggi (terbanyak) dan paling pendek (paling sedikit).',
      },
    ],
    pertanyaanPemantik: [
      'Warna tutup botol mana yang jumlahnya paling banyak di grafikmu?',
      'Berapa selisih tutup botol merah dan biru?',
    ],
  },
  {
    id: 'act-45-12',
    namaKegiatan: 'Ansambel Ritme Batok Kelapa & Marakas Botol Daur Ulang',
    sentra: 'Sentra Gerak & Musik',
    tema: 'Imajinasiku & Kreativitas',
    subTema: 'Suara dan Irama Alam',
    usia: '4-5',
    durasiMenit: 40,
    looseParts: [
      'Pasangan batok kelapa yang sudah diamplas halus',
      'Botol plastik kecil tertutup rapat berisi beras, jagung, dan kerikil',
      'Stik kayu dan ember kecil terbalik sebagai drum',
      'Selendang tari warna-warni untuk gerak ekspresif',
    ],
    tujuanCapaian: [
      {
        elemen: 'Jati Diri',
        deskripsi: 'Anak menggerakkan tubuh secara seimbang dan ekspresif mengikuti perubahan tempo musik cepat dan lambat.',
      },
      {
        elemen: 'Dasar Literasi & STEAM',
        deskripsi: 'Anak membedakan karakteristik bunyi dari bahan berbeda (biji jagung vs beras vs ketukan batok) dan mengikuti pola ketukan 1-2-3.',
      },
    ],
    langkahRingkas: [
      {
        tahap: 'Pembukaan',
        instruksi: 'Guru mengetuk batok kelapa dengan variasi tempo lambat-cepat dan mengajak anak menebak perbedaan suara botol berisi beras dan kerikil.',
      },
      {
        tahap: 'Inti',
        instruksi: 'Anak memilih instrumen loose parts, bermain musik mengiringi lagu daerah secara berkelompok, dan menari bebas dengan selendang.',
      },
      {
        tahap: 'Refleksi',
        instruksi: 'Pendinginan sambil menarik napas tenang dan mendiskusikan alat mana yang paling disukai anak.',
      },
    ],
    pertanyaanPemantik: [
      'Mengapa suara botol berisi batu lebih nyaring daripada botol berisi beras?',
      'Bagaimana gerakanmu saat musik dimainkan dengan tempo pelan?',
    ],
  },
  {
    id: 'act-34-01',
    namaKegiatan: 'Merancang Kebun Binatang Mini dengan Pagar Stik & Ranting',
    sentra: 'Sentra Balok & Konstruksi',
    tema: 'Aku Sayang Bumi',
    subTema: 'Hewan Sahabatku',
    usia: '4-5',
    durasiMenit: 45,
    looseParts: [
      'Balok unit kayu berbagai bentuk',
      'Stik es krim lebar dan ranting kayu bersih',
      'Miniatur hewan plastik/kayu',
      'Daun kering dan kerikil halus ukuran sedang',
      'Kain flanel hijau dan biru sebagai rumput dan kolam',
    ],
    tujuanCapaian: [
      {
        elemen: 'Nilai Agama & Budi Pekerti',
        deskripsi: 'Anak menunjukkan rasa sayang terhadap binatang ciptaan Tuhan dengan menyediakan ruang dan makanan dalam permainan.',
      },
      {
        elemen: 'Dasar Literasi & STEAM',
        deskripsi: 'Anak merancang pembatas kandang tertutup dan mengelompokkan hewan berdasarkan habitat atau ukurannya.',
      },
    ],
    langkahRingkas: [
      {
        tahap: 'Pembukaan',
        instruksi: 'Diskusi singkat tentang hewan yang pernah dilihat anak dan kebutuhan tempat tinggalnya (kolam bebek, padang rumput gajah).',
      },
      {
        tahap: 'Inti',
        instruksi: 'Anak membangun area kandang memakai balok, membuat pagar dari stik/ranting, lalu menata kain flanel, label nama hewan, dan miniatur hewan.',
      },
      {
        tahap: 'Refleksi',
        instruksi: 'Setiap anak menyebutkan ciri hewan di kebun binatangnya lalu bersama membereskan alat ke wadah berlabel.',
      },
    ],
    pertanyaanPemantik: [
      'Mengapa gajah butuh kandang yang lebih besar daripada bebek?',
      'Bahan apa yang kamu pakai untuk membuat pintu pagarnya?',
    ],
  },
  {
    id: 'act-34-02',
    namaKegiatan: 'Meramu Teh Bunga Telang & Eksperimen Perubahan Warna',
    sentra: 'Sentra Bahan Alam & Sains',
    tema: 'Aku Cinta Indonesia',
    subTema: 'Minuman Herbal Nusantara',
    usia: '4-5',
    durasiMenit: 40,
    looseParts: [
      'Bunga telang kering/segar aman konsumsi',
      'Air hangat dalam teko kecil (suhu aman anak)',
      'Potongan jeruk nipis dan madu/gula batu opsional',
      'Gelas bening, sendok kayu kecil, dan saringan teh',
      'Pipet plastik besar untuk meneteskan perasan jeruk',
    ],
    tujuanCapaian: [
      {
        elemen: 'Dasar Literasi & STEAM',
        deskripsi: 'Anak mengamati perubahan warna biru menjadi ungu saat air bunga telang ditetesi perasan jeruk nipis dan mencatat hasil pengamatannya.',
      },
      {
        elemen: 'Jati Diri',
        deskripsi: 'Anak melatih kesabaran saat menyaring kelopak bunga dan mengaduk minuman sendiri dengan hati-hati.',
      },
    ],
    langkahRingkas: [
      {
        tahap: 'Pembukaan',
        instruksi: 'Ajak anak mengamati warna dan bentuk bunga telang serta mencium aroma jeruk nipis.',
      },
      {
        tahap: 'Inti',
        instruksi: 'Anak merendam bunga telang di gelas berisi air hangat hingga biru, menyaringnya, lalu meneteskan air jeruk nipis memakai pipet.',
      },
      {
        tahap: 'Refleksi',
        instruksi: 'Anak menceritakan perubahan warna yang terjadi ("ajaib, jadi ungu!") dan mencicipi minuman sehat bersama.',
      },
    ],
    pertanyaanPemantik: [
      'Apa yang terjadi pada warna air setelah bunga telang masuk?',
      'Mengapa warnanya berubah setelah kita teteskan jeruk nipis?',
    ],
  },
  {
    id: 'act-34-03',
    namaKegiatan: 'Kolase Wajah Diriku dari Biji, Benang Wol & Kancing Besar',
    sentra: 'Sentra Seni & Kreasi',
    tema: 'Diriku & Keluargaku',
    subTema: 'Mengenal Wajahku',
    usia: '4-5',
    durasiMenit: 40,
    looseParts: [
      'Piring kertas atau potongan kardus bentuk lingkaran',
      'Potongan benang wol hitam/cokelat (rambut)',
      'Kancing kayu/plastik besar dan tutup botol (mata/hidung)',
      'Biji jagung/kacang merah atau pita kain (senyum)',
      'Lem PVA aman anak dan cermin kecil',
    ],
    tujuanCapaian: [
      {
        elemen: 'Jati Diri',
        deskripsi: 'Anak mengenali ciri fisik wajahnya sendiri (mata, hidung, mulut, rambut) dan bangga terhadap keunikan dirinya.',
      },
      {
        elemen: 'Dasar Literasi & STEAM',
        deskripsi: 'Anak memposisikan bagian wajah secara simetris dan memahami jumlah sepasang mata serta satu mulut.',
      },
    ],
    langkahRingkas: [
      {
        tahap: 'Pembukaan',
        instruksi: 'Ajak anak bercermin sebentar sambil menyentuh mata, hidung, telinga, dan rambutnya masing-masing.',
      },
      {
        tahap: 'Inti',
        instruksi: 'Anak menata aneka loose parts di atas piring kertas membentuk ekspresi wajah (senang/terkejut) sebelum menempelkannya.',
      },
      {
        tahap: 'Refleksi',
        instruksi: 'Anak menunjukkan karya wajahnya dan bercerita bagian rambut atau senyum yang paling disukainya.',
      },
    ],
    pertanyaanPemantik: [
      'Ekspresi wajah apa yang sedang kamu buat? Mengapa dia tersenyum?',
      'Bahan apa yang paling cocok untuk membuat rambut keriting atau lurus?',
    ],
  },
  {
    id: 'act-34-04',
    namaKegiatan: 'Pasar Buah & Sayur Tradisional di Sudut Kampung',
    sentra: 'Sentra Main Peran',
    tema: 'Lingkungan Sekitarku',
    subTema: 'Pasar di Dekat Rumah',
    usia: '5-6',
    durasiMenit: 45,
    looseParts: [
      'Keranjang anyaman bambu kecil dan nampan',
      'Kulit jeruk kering, buah pinus, batu dicat, dan kain gulung (sayur)',
      'Kertas potongan daun/kardus bertulis angka harga sebagai uang mainan',
      'Timbangan gantung mainan atau gantungan baju & mangkuk',
      'Tas belanja kain perca',
    ],
    tujuanCapaian: [
      {
        elemen: 'Jati Diri',
        deskripsi: 'Anak mampu bermain peran bergantian menjadi penjual, kasir, dan pembeli dengan sikap ramah serta antre.',
      },
      {
        elemen: 'Dasar Literasi & STEAM',
        deskripsi: 'Anak mengenal konsep transaksi jual-beli, membilang uang mainan hingga 10, dan menuliskan daftar belanja sederhana.',
      },
    ],
    langkahRingkas: [
      {
        tahap: 'Pembukaan',
        instruksi: 'Bahas pengalaman anak ikut belanja ke pasar, lalu sepakati peran penjual, kasir, dan pembeli.',
      },
      {
        tahap: 'Inti',
        instruksi: 'Anak menata dagangan dari loose parts di keranjang bambu, memasang label harga, melakukan tawar-menawar, menimbang, dan membayar dengan uang daun/kertas.',
      },
      {
        tahap: 'Refleksi',
        instruksi: 'Tanyakan barang apa yang dibeli anak hari ini dan berapa total uang yang dibayarkan.',
      },
    ],
    pertanyaanPemantik: [
      'Berapa harga semua buah yang kamu beli untuk dimasak di rumah?',
      'Bagaimana cara menyapa pembeli agar senang belanja di tokomu?',
    ],
  },
  {
    id: 'act-34-05',
    namaKegiatan: 'Pola Berulang (AB-AB & ABC-ABC) dengan Tutup Botol & Kerang',
    sentra: 'Sentra Persiapan',
    tema: 'Bermain dan Bekerjasama',
    subTema: 'Bermain Pola Bersama',
    usia: '5-6',
    durasiMenit: 40,
    looseParts: [
      'Tutup botol plastik dua atau tiga warna kontras',
      'Cangkang kerang laut besar dan batu kerikil halus',
      'Batang kayu stik polos sebagai garis alas',
      'Kartu pola visual (contoh urutan AB-AB dan ABC-ABC)',
    ],
    tujuanCapaian: [
      {
        elemen: 'Dasar Literasi & STEAM',
        deskripsi: 'Anak mengenali, melanjutkan, dan menciptakan pola berulang kompleks (ABC-ABC atau AABB) menggunakan benda konkret.',
      },
      {
        elemen: 'Jati Diri',
        deskripsi: 'Anak dapat bekerja berpasangan bersama satu teman untuk memperpanjang dan memeriksa ketepatan barisan pola.',
      },
    ],
    langkahRingkas: [
      {
        tahap: 'Pembukaan',
        instruksi: 'Tepuk pola berirama (tepuk tangan - petik jari - tepuk paha), lalu tunjukkan deretan tutup botol, kerang, dan batu di papan meja.',
      },
      {
        tahap: 'Inti',
        instruksi: 'Anak menyusun barisan pola mengikuti kartu pemantik, lalu berpasangan dengan teman menciptakan pola barunya sendiri.',
      },
      {
        tahap: 'Refleksi',
        instruksi: 'Anak membaca urutan polanya dengan suara lantang dan saling mengecek pola teman.',
      },
    ],
    pertanyaanPemantik: [
      'Setelah kerang dan batu ini, benda apa yang harus kita letakkan berikutnya?',
      'Bagaimana kalau kita ubah polanya menjadi dua tutup botol lalu satu kerang?',
    ],
  },
  {
    id: 'act-34-06',
    namaKegiatan: 'Jalur Taman Budi Pekerti & Kartu Sikap Baik',
    sentra: 'Sentra Imtaq & Budi Pekerti',
    tema: 'Diriku & Keluargaku',
    subTema: 'Sopan Santun Sehari-hari',
    usia: '5-6',
    durasiMenit: 40,
    looseParts: [
      'Tali tambang rami atau kain panjang sebagai garis jalan',
      'Batu pipih besar untuk pijakan keseimbangan',
      'Ranting berdaun dan bunga tabur',
      'Kartu simbol dan tulisan kata baik (Senyum, Salam, Sapa, Tolong, Maaf, Terima Kasih)',
    ],
    tujuanCapaian: [
      {
        elemen: 'Nilai Agama & Budi Pekerti',
        deskripsi: 'Anak mempraktikkan sikap santun dan mencontohkan situasi kapan mengucapkan tolong, maaf, serta terima kasih kepada teman.',
      },
      {
        elemen: 'Jati Diri',
        deskripsi: 'Anak menjaga keseimbangan tubuh saat melangkah di atas jalur pijakan batu pipih secara bergiliran.',
      },
    ],
    langkahRingkas: [
      {
        tahap: 'Pembukaan',
        instruksi: 'Bercerita singkat tentang anak ramah yang selalu menyapa dan menolong teman di sekolah.',
      },
      {
        tahap: 'Inti',
        instruksi: 'Anak menata jalur taman dari tali dan batu pipih, lalu berjalan berpasangan sambil berhenti di pos kartu kata baik untuk memperagakan dialog singkatnya.',
      },
      {
        tahap: 'Refleksi',
        instruksi: 'Diskusikan perasaan anak ketika mendapat sapaan hangat dan bantuan dari temannya.',
      },
    ],
    pertanyaanPemantik: [
      'Apa yang kita ucapkan jika tidak sengaja menyenggol teman atau butuh bantuan?',
      'Bagaimana perasaanmu ketika temanmu menyapamu dengan senyum?',
    ],
  },

  // ======================== KELOMPOK A & B LANJUTAN (USIA 4–6 TAHUN) ========================
  {
    id: 'act-45-01',
    namaKegiatan: 'Jembatan Penyeberangan Desa dari Balok, Pipa & Tali',
    sentra: 'Sentra Balok & Konstruksi',
    tema: 'Lingkungan Sekitarku',
    subTema: 'Transportasi & Jalan Desa',
    usia: '4-5',
    durasiMenit: 50,
    looseParts: [
      'Balok unit dan balok setengah lingkaran',
      'Potongan pipa paralon kecil dan papan kayu tipis (papan jembatan)',
      'Tali rami untuk pengikat pagar jembatan',
      'Kain biru sebagai aliran sungai dan batu kali',
      'Mobil-mobilan kayu dan orang-orangan pasak',
    ],
    tujuanCapaian: [
      {
        elemen: 'Dasar Literasi & STEAM',
        deskripsi: 'Anak menerapkan prinsip rekayasa dasar (tiang penyangga, bentangan papan, uji beban kendaraan) saat membangun jembatan.',
      },
      {
        elemen: 'Jati Diri',
        deskripsi: 'Anak berdiskusi, berbagi tugas, dan menyepakati desain konstruksi bersama kelompok kecil 3–4 anak.',
      },
    ],
    langkahRingkas: [
      {
        tahap: 'Pembukaan',
        instruksi: 'Tampilkan foto jembatan bambu/kayu di desa, lalu tantang anak: "Bagaimana caranya mobil-mobilan menyeberangi sungai kain biru ini?"',
      },
      {
        tahap: 'Inti',
        instruksi: 'Kelompok kecil merancang tiang penyangga dari balok/pipa, meletakkan papan jembatan, menguji kekuatannya dengan mobil kayu, dan memperbaiki bila goyah.',
      },
      {
        tahap: 'Refleksi',
        instruksi: 'Kelompok mempresentasikan cara jembatan mereka bertahan menahan beban dan menceritakan tantangan saat membangunnya.',
      },
    ],
    pertanyaanPemantik: [
      'Apa yang terjadi jika tiang penyangga di tengah sungai digeser lebih jauh?',
      'Bagaimana agar mobil tidak tergelincir di pinggir jembatan?',
    ],
  },
  {
    id: 'act-45-02',
    namaKegiatan: 'Filter Air Sederhana dengan Kerikil, Pasir & Arang Aktif',
    sentra: 'Sentra Bahan Alam & Sains',
    tema: 'Aku Sayang Bumi',
    subTema: 'Menjaga Air Tetap Bersih',
    usia: '4-5',
    durasiMenit: 45,
    looseParts: [
      'Botol plastik bekas 1,5 L dipotong bagian atas (corong)',
      'Kapas atau kain kasa bersih',
      'Kerikil besar, kerikil halus, pasir bersih, dan potongan arang kayu',
      'Air keruh campuran tanah kebun dalam gelas takar',
      'Kaca pembesar untuk mengamati partikel air',
    ],
    tujuanCapaian: [
      {
        elemen: 'Nilai Agama & Budi Pekerti',
        deskripsi: 'Anak memahami tanggung jawab menjaga kebersihan sumber air sebagai bentuk syukur menjaga bumi.',
      },
      {
        elemen: 'Dasar Literasi & STEAM',
        deskripsi: 'Anak menyusun lapisan penyaring berurutan, membuat prediksi, dan membandingkan kejernihan air sebelum dan sesudah disaring.',
      },
    ],
    langkahRingkas: [
      {
        tahap: 'Pembukaan',
        instruksi: 'Bandingkan segelas air jernih dan air tanah keruh, ajak anak mengamati kotoran dengan kaca pembesar.',
      },
      {
        tahap: 'Inti',
        instruksi: 'Anak menyusun lapisan kapas, arang, pasir, dan kerikil ke corong botol terbalik, lalu menuangkan air keruh perlahan dan mengamati tetesan air di bawah.',
      },
      {
        tahap: 'Refleksi',
        instruksi: 'Anak menggambar urutan lapisan filter di kertas catatan dan menjelaskan lapisan mana yang menahan lumpur.',
      },
    ],
    pertanyaanPemantik: [
      'Menurutmu air setelah melewati pasir dan kerikil akan jadi seperti apa?',
      'Mengapa kita perlu menghemat air bersih setiap hari?',
    ],
  },
  {
    id: 'act-45-03',
    namaKegiatan: 'Batik Jumputan Mini di Saputangan Menggunakan Karet & Kunyit',
    sentra: 'Sentra Seni & Kreasi',
    tema: 'Aku Cinta Indonesia',
    subTema: 'Karya Budaya Batik',
    usia: '4-5',
    durasiMenit: 50,
    looseParts: [
      'Potongan kain katun putih ukuran 25x25 cm',
      'Karet gelang dan kelereng/batu bulat kecil',
      'Ekstrak pewarna alami (kunyit, daun suji, buah naga/bit)',
      'Jepitan jemuran kayu dan baskom celup',
      'Tali jemuran rendah di sudut kelas',
    ],
    tujuanCapaian: [
      {
        elemen: 'Nilai Agama & Budi Pekerti',
        deskripsi: 'Anak mengenal dan menghargai warisan budaya kain batik Indonesia sebagai kekayaan bangsa.',
      },
      {
        elemen: 'Dasar Literasi & STEAM',
        deskripsi: 'Anak mengamati proses ikat-celup, peresapan warna pada serat kain, dan pola simetris lingkaran yang muncul.',
      },
    ],
    langkahRingkas: [
      {
        tahap: 'Pembukaan',
        instruksi: 'Perlihatkan kain batik jumputan asli, lalu demonstrasikan cara membungkus batu kecil dengan kain dan mengikatnya dengan karet.',
      },
      {
        tahap: 'Inti',
        instruksi: 'Anak mengikat 3–5 titik pada kain, mencelupkannya ke baskom pewarna alami selama 2 menit, memeras lembut, lalu membuka ikatan karetnya.',
      },
      {
        tahap: 'Refleksi',
        instruksi: 'Anak menjemur karyanya dengan jepitan kayu dan mengamati mengapa bagian yang terikat karet tetap berwarna putih.',
      },
    ],
    pertanyaanPemantik: [
      'Mengapa warna kuning tidak masuk ke bagian kain yang diikat karet?',
      'Pola lingkaranmu mirip bentuk apa?',
    ],
  },
  {
    id: 'act-45-04',
    namaKegiatan: 'Klinik Dokter Hewan & Perawatan Sahabat Alam',
    sentra: 'Sentra Main Peran',
    tema: 'Bermain dan Bekerjasama',
    subTema: 'Profesi di Sekitarku',
    usia: '4-5',
    durasiMenit: 45,
    looseParts: [
      'Selang karet pendek dan tutup botol (stetoskop kreasi)',
      'Kain kasa gulung, plester kertas, dan kotak kardus (kotak P3K)',
      'Boneka/miniatur hewan dan keranjang tidur dari kain perca',
      'Papan jalan kardus, kertas catatan resep, dan pensil warna',
      'Botol semprot kecil dan pipet plastik (obat tetes)',
    ],
    tujuanCapaian: [
      {
        elemen: 'Jati Diri',
        deskripsi: 'Anak berkolaborasi dalam peran (dokter hewan, perawat, pemilik hewan) serta menunjukkan empati saat merawat pasien.',
      },
      {
        elemen: 'Dasar Literasi & STEAM',
        deskripsi: 'Anak mempraktikkan keaksaraan fungsional dengan menuliskan simbol/huruf awal nama hewan dan dosis tetes di kartu pasien.',
      },
    ],
    langkahRingkas: [
      {
        tahap: 'Pembukaan',
        instruksi: 'Ajak anak membuat stetoskop sederhana dari selang & tutup botol dan menyusun meja pendaftaran klinik.',
      },
      {
        tahap: 'Inti',
        instruksi: 'Anak bergiliran membawa hewan peliharaan yang sakit, mendaftar di meja resepsionis, diperiksa dokter, diberi balutan kasa, dan menerima kartu resep.',
      },
      {
        tahap: 'Refleksi',
        instruksi: 'Diskusi singkat mengenai alat apa yang paling membantu dokter hewan dan pentingnya merawat hewan peliharaan.',
      },
    ],
    pertanyaanPemantik: [
      'Kucing ini sakit apa? Bagaimana cara kita membantunya cepat sembuh?',
      'Berapa tetes vitamin yang harus diberikan perawat?',
    ],
  },
  {
    id: 'act-45-05',
    namaKegiatan: 'Menulis Nama & Menghitung Huruf dengan Ranting, Biji & Kerikil',
    sentra: 'Sentra Persiapan',
    tema: 'Diriku & Keluargaku',
    subTema: 'Namaku Istimewa',
    usia: '4-5',
    durasiMenit: 40,
    looseParts: [
      'Kartu nama anak berukuran besar dengan garis bantu',
      'Ranting kayu pendek berbagai panjang (garis lurus huruf)',
      'Biji saga/jagung, kancing, dan kerikil putih halus',
      'Nampan pasir halus untuk latihan jejak jari',
      'Kertas potongan untuk mencatat jumlah huruf',
    ],
    tujuanCapaian: [
      {
        elemen: 'Dasar Literasi & STEAM',
        deskripsi: 'Anak mengenali huruf-huruf penyusun namanya sendiri, menyusunnya dari loose parts, serta menghitung jumlah total hurufnya.',
      },
      {
        elemen: 'Jati Diri',
        deskripsi: 'Anak membandingkan panjang nama dirinya dan temannya dengan sikap saling menghargai.',
      },
    ],
    langkahRingkas: [
      {
        tahap: 'Pembukaan',
        instruksi: 'Tepuk suku kata nama masing-masing anak dan tunjukkan cara menyusun huruf "A" dari tiga potong ranting.',
      },
      {
        tahap: 'Inti',
        instruksi: 'Anak membentuk huruf namanya di atas meja atau nampan pasir memakai ranting dan kerikil, lalu menghitung jumlah hurufnya dan membandingkannya dengan nama teman sebangku.',
      },
      {
        tahap: 'Refleksi',
        instruksi: 'Anak menyebutkan huruf pertama namanya dan menunjuk teman yang memiliki huruf awalan yang sama.',
      },
    ],
    pertanyaanPemantik: [
      'Ada berapa huruf di namamu? Bahan apa yang paling mudah dibentuk jadi huruf melengkung?',
      'Huruf apa yang sama antara namamu dan nama temanmu?',
    ],
  },
  {
    id: 'act-45-06',
    namaKegiatan: 'Panggung Wayang Bayangan Dongeng Nusantara',
    sentra: 'Sentra Imtaq & Budi Pekerti',
    tema: 'Imajinasiku & Kreativitas',
    subTema: 'Cerita Teladan Baik',
    usia: '4-5',
    durasiMenit: 45,
    looseParts: [
      'Kardus bekas besar berlubang dilapisi kertas minyak/kalkir',
      'Senter LED sebagai sumber cahaya belakang layar',
      'Potongan kardus siluet hewan/tokoh ditempel pada sumpit bambu',
      'Daun kering dan ranting sebagai properti latar hutan',
      'Kaleng/sendok untuk efek suara',
    ],
    tujuanCapaian: [
      {
        elemen: 'Nilai Agama & Budi Pekerti',
        deskripsi: 'Anak menyimpulkan pesan moral kebaikan (jujur, suka menolong) dari cerita wayang bayangan yang dimainkan.',
      },
      {
        elemen: 'Dasar Literasi & STEAM',
        deskripsi: 'Anak memahami hubungan cahaya dan bayangan (semakin dekat senter, bayangan membesar) sambil bercerita runtut.',
      },
    ],
    langkahRingkas: [
      {
        tahap: 'Pembukaan',
        instruksi: 'Gelapkan sedikit sudut sentra, nyalakan senter di balik layar kertas minyak, dan ajak anak menebak bayangan tangan atau tokoh kardus.',
      },
      {
        tahap: 'Inti',
        instruksi: 'Anak membuat tokoh wayang sederhana dari potongan kardus & sumpit, lalu bergantian memainkan adegan pendek bertema tolong-menolong.',
      },
      {
        tahap: 'Refleksi',
        instruksi: 'Ajak anak menjelaskan sikap baik apa yang ditunjukkan tokoh dalam cerita tadi.',
      },
    ],
    pertanyaanPemantik: [
      'Bagaimana agar bayangan kelinci terlihat raksasa di layar?',
      'Apa tindakan baik yang dilakukan tokoh ketika temannya kesulitan?',
    ],
  },

  // ======================== USIA 5–6 TAHUN (TK B / PERSIAPAN SD) ========================
  {
    id: 'act-56-01',
    namaKegiatan: 'Merancang Denah Kota Ramah Lingkungan dari Balok & Kardus Daur Ulang',
    sentra: 'Sentra Balok & Konstruksi',
    tema: 'Aku Sayang Bumi',
    subTema: 'Kota Hijau Masa Depan',
    usia: '5-6',
    durasiMenit: 55,
    looseParts: [
      'Set lengkap balok unit dan balok arsitektur',
      'Kotak bekas pasta gigi, kemasan susu bersih, dan tutup galon',
      'Ranting pohon, lumut kering, dan papan kayu sebagai taman kota',
      'Kertas kraft gulungan untuk menggambar jalur jalan dan rel',
      'Spidol dan kertas label kecil untuk menamai gedung (Sekolah, Puskesmas, Bank Sampah)',
    ],
    tujuanCapaian: [
      {
        elemen: 'Dasar Literasi & STEAM',
        deskripsi: 'Anak menerjemahkan denah 2D menjadi bangunan 3D proporsional serta melabeli fasilitas umum menggunakan tulisan sendiri.',
      },
      {
        elemen: 'Nilai Agama & Budi Pekerti',
        deskripsi: 'Anak menyertakan ruang terbuka hijau, tempat sampah terpilah, dan rumah ibadah dalam tata kota sebagai wujud kepedulian sosial dan lingkungan.',
      },
    ],
    langkahRingkas: [
      {
        tahap: 'Pembukaan',
        instruksi: 'Diskusikan fasilitas penting di sebuah kota ramah lingkungan (taman, jalur sepeda, tempat daur ulang) dan bagi kelompok perencana.',
      },
      {
        tahap: 'Inti',
        instruksi: 'Anak menggambar jalur jalan di kertas kraft, membangun gedung dari kombinasi balok dan kardus bekas, menambahkan area hijau, serta memasang label nama bangunan.',
      },
      {
        tahap: 'Refleksi',
        instruksi: 'Tur keliling kota: setiap kelompok menjelaskan fungsi tiap gedung dan rute perjalanan dari rumah menuju sekolah.',
      },
    ],
    pertanyaanPemantik: [
      'Di mana sebaiknya kita letakkan taman kota agar semua warga mudah berolahraga?',
      'Bagaimana cara warga mengelola sampah di kota buatan kelompokmu?',
    ],
  },
  {
    id: 'act-56-02',
    namaKegiatan: 'Katrol & Lintasan Kelereng Gravitasi dengan Bambu Belah & Paralon',
    sentra: 'Sentra Bahan Alam & Sains',
    tema: 'Imajinasiku & Kreativitas',
    subTema: 'Gaya dan Gerak Benda',
    usia: '5-6',
    durasiMenit: 50,
    looseParts: [
      'Potongan bambu belah setengah lingkaran (berbagai panjang)',
      'Pipa paralon belah dan gulungan kardus panjang',
      'Kelereng besar/bola kayu kecil dan batu bulat',
      'Balok kayu atau kursi kecil sebagai penopang ketinggian',
      'Masking tape (lakban kertas) dan mangkuk penangkap',
    ],
    tujuanCapaian: [
      {
        elemen: 'Dasar Literasi & STEAM',
        deskripsi: 'Anak bereksperimen dengan kemiringan bidang miring, kecepatan gerak bola, serta memodifikasi sambungan lintasan bila bola terjatuh.',
      },
      {
        elemen: 'Jati Diri',
        deskripsi: 'Anak menunjukkan daya juang (resiliensi) saat percobaan pertama gagal dan bekerja sama menguji ulang rancangan.',
      },
    ],
    langkahRingkas: [
      {
        tahap: 'Pembukaan',
        instruksi: 'Berikan tantangan rekayasa: "Buatlah lintasan yang bisa mengantarkan bola kayu dari atas meja masuk ke mangkuk di lantai tanpa disentuh tangan!"',
      },
      {
        tahap: 'Inti',
        instruksi: 'Anak menyambung bambu belah dan paralon dengan sudut kemiringan tertentu menggunakan penyangga balok dan lakban kertas, lalu menguji kecepatan bola.',
      },
      {
        tahap: 'Refleksi',
        instruksi: 'Bandingkan lintasan yang paling cepat vs paling lambat dan catat panjang lintasan menggunakan satuan ukur tidak baku (jengkal/balok).',
      },
    ],
    pertanyaanPemantik: [
      'Apa yang terjadi jika posisi bambu paling atas kita buat lebih tinggi?',
      'Di titik mana bola sering keluar jalur, dan bagaimana caramu memperbaikinya?',
    ],
  },
  {
    id: 'act-56-03',
    namaKegiatan: 'Merancang Tenun Mini Tradisional Menggunakan Bingkai Kardus & Serat Alam',
    sentra: 'Sentra Seni & Kreasi',
    tema: 'Aku Cinta Indonesia',
    subTema: 'Kain Tenun Nusantara',
    usia: '5-6',
    durasiMenit: 50,
    looseParts: [
      'Potongan kardus tebal bertakik di atas-bawah (alat tenun mini)',
      'Benang katun/kasur sebagai benang lungsi',
      'Pita kain perca, tali rafia warna, daun pandan kering, dan benang wol',
      'Jarum tumpul plastik atau stik kayu kecil sebagai pengait pakan',
    ],
    tujuanCapaian: [
      {
        elemen: 'Jati Diri',
        deskripsi: 'Anak melatih ketelitian koordinasi jari halus dan kesabaran melakukan pola anyaman atas-bawah secara konsisten.',
      },
      {
        elemen: 'Dasar Literasi & STEAM',
        deskripsi: 'Anak merancang pola warna berulang (ABC-ABC) pada karya tenun sekaligus menghargai proses pembuatan kain tradisional.',
      },
    ],
    langkahRingkas: [
      {
        tahap: 'Pembukaan',
        instruksi: 'Tunjukkan kain tenun/songket daerah, jelaskan konsep benang tegak dan menyilang (atas-bawah-atas-bawah).',
      },
      {
        tahap: 'Inti',
        instruksi: 'Anak menyisipkan pita kain perca, benang wol, atau helai pandan secara selang-seling melewati benang lungsi pada papan kardus berpola.',
      },
      {
        tahap: 'Refleksi',
        instruksi: 'Pamerkan karya tenun mini dan minta anak menceritakan pola warna pilihan serta bagian yang paling menantang.',
      },
    ],
    pertanyaanPemantik: [
      'Pola warna apa yang akan muncul di baris berikutnya pada tenunanmu?',
      'Apa bedanya menenun dengan pita kain dibanding helai daun pandan?',
    ],
  },
  {
    id: 'act-56-04',
    namaKegiatan: 'Kantor Pos & Pengiriman Paket Antar Pulau Nusantara',
    sentra: 'Sentra Main Peran',
    tema: 'Bermain dan Bekerjasama',
    subTema: 'Komunikasi & Ekspedisi',
    usia: '5-6',
    durasiMenit: 50,
    looseParts: [
      'Kotak kardus aneka ukuran dan kertas pembungkus koran bekas',
      'Tali rami, lakban kertas, dan stempel kayu/tutup botol',
      'Timbangan dapur analog atau neraca keseimbangan buatan',
      'Peta Indonesia sederhana dan kertas label alamat serta perangko stiker',
      'Topi kurir dan tas selempang kain',
    ],
    tujuanCapaian: [
      {
        elemen: 'Dasar Literasi & STEAM',
        deskripsi: 'Anak menulis alamat tujuan kota di Indonesia, membaca angka timbangan berat paket, dan menghitung biaya kirim sederhana.',
      },
      {
        elemen: 'Jati Diri',
        deskripsi: 'Anak menjalankan tanggung jawab sesuai perannya (pengemas, kasir timbangan, kurir pengantar) dalam alur kerja tim.',
      },
    ],
    langkahRingkas: [
      {
        tahap: 'Pembukaan',
        instruksi: 'Bahasa alur pengiriman paket dari rumah ke pulau lain di peta Indonesia dan kenalkan peran petugas pos.',
      },
      {
        tahap: 'Inti',
        instruksi: 'Anak membungkus benda kelas menjadi paket, menimbang beratnya, menuliskan kota tujuan dan jumlah perangko, lalu kurir mengantar ke alamat sudut kelas.',
      },
      {
        tahap: 'Refleksi',
        instruksi: 'Periksa bersama kartu resi paket yang sudah terkirim dan diskusikan pentingnya menulis alamat secara jelas.',
      },
    ],
    pertanyaanPemantik: [
      'Paket mana yang paling berat dan butuh lebih banyak perangko?',
      'Kalau alamat pengirim lupa ditulis, apa yang akan terjadi?',
    ],
  },
  {
    id: 'act-56-05',
    namaKegiatan: 'Toko Timbangan & Penjumlahan Konkret dengan Biji-Bijian & Neraca Kayu',
    sentra: 'Sentra Persiapan',
    tema: 'Lingkungan Sekitarku',
    subTema: 'Belanja Cermat & Berhitung',
    usia: '5-6',
    durasiMenit: 45,
    looseParts: [
      'Neraca keseimbangan sederhana dari gantungan baju dan 2 gelas gantung',
      'Kelereng/batu seragam sebagai satuan berat standar',
      'Biji kemiri, buah pinus, cangkang kerang, dan potongan kayu',
      'Kartu angka 1–20 dan buku catatan kecil',
    ],
    tujuanCapaian: [
      {
        elemen: 'Dasar Literasi & STEAM',
        deskripsi: 'Anak membandingkan berat dua benda berbeda (lebih berat/lebih ringan/seimbang) serta melakukan penjumlahan dan pengurangan konkret hingga 20.',
      },
      {
        elemen: 'Jati Diri',
        deskripsi: 'Anak mencatat hasil percobaan penimbangannya sendiri dengan teliti dan jujur.',
      },
    ],
    langkahRingkas: [
      {
        tahap: 'Pembukaan',
        instruksi: 'Demonstrasikan cara kerja neraca gantungan: mengapa sisi yang lebih berat turun ke bawah.',
      },
      {
        tahap: 'Inti',
        instruksi: 'Anak menaruh 1 buah pinus di sisi kiri, lalu menghitung berapa batu/kelereng yang harus dimasukkan ke sisi kanan agar neraca seimbang, kemudian mencatat angkanya.',
      },
      {
        tahap: 'Refleksi',
        instruksi: 'Bandingkan catatan anak: benda mana yang butuh kelereng paling banyak agar seimbang?',
      },
    ],
    pertanyaanPemantik: [
      'Berapa kelereng lagi yang dibutuhkan supaya kedua gelas sejajar?',
      'Jika ditambah 3 biji kemiri lagi, kira-kira berapa total beratnya?',
    ],
  },
  {
    id: 'act-56-06',
    namaKegiatan: 'Orkestra Daur Ulang: Mencipta Pola Irama 4 Ketukan',
    sentra: 'Sentra Gerak & Musik',
    tema: 'Imajinasiku & Kreativitas',
    subTema: 'Harmoni Nada Nusantara',
    usia: '5-6',
    durasiMenit: 45,
    looseParts: [
      'Botol kaca berisi air dengan ketinggian berbeda (alat pukul nada)',
      'Kaleng biskuit bekas, pipa bambu (kentongan), dan galon kosong',
      'Stik kayu/sumpit bambu untuk alat pukul',
      'Kartu simbol notasi ketukan (lingkaran besar = keras, kecil = pelan)',
    ],
    tujuanCapaian: [
      {
        elemen: 'Dasar Literasi & STEAM',
        deskripsi: 'Anak memahami hubungan tinggi kolom air pada botol dengan tinggi-rendahnya nada suara serta membaca simbol pola ketukan 4 hitungan.',
      },
      {
        elemen: 'Jati Diri',
        deskripsi: 'Anak mampu menahan diri menunggu giliran masuk bagian musiknya dalam ansambel bersama teman.',
      },
    ],
    langkahRingkas: [
      {
        tahap: 'Pembukaan',
        instruksi: 'Ajak anak memukul pelan botol berisi air sedikit dan banyak, dengarkan perbedaan bunyi tinggi dan rendahnya.',
      },
      {
        tahap: 'Inti',
        instruksi: 'Anak menyusun kartu simbol pola 4 ketukan, memilih instrumen daur ulang, lalu memainkan musik pengiring lagu daerah secara bergantian dengan dirigen cilik.',
      },
      {
        tahap: 'Refleksi',
        instruksi: 'Tanyakan bagaimana rasanya bermain bersama dalam satu grup musik dan menjaga tempo agar tidak saling mendahului.',
      },
    ],
    pertanyaanPemantik: [
      'Botol dengan air paling sedikit suaranya lebih nyaring atau lebih rendah?',
      'Apa yang terjadi jika semua teman memukul tanpa memperhatikan aba-aba dirigen?',
    ],
  },
];

export interface LoosePartsCategory {
  kategori: string;
  contohBahan: string;
  manfaatUtama: string;
  catatanKeamanan: string;
}

export const LOOSE_PARTS_GUIDE: LoosePartsCategory[] = [
  {
    kategori: 'Bahan Alam',
    contohBahan: 'Ranting, daun kering, batu kali, biji-bijian besar, cangkang kerang, buah pinus, pasir, air, tanah liat.',
    manfaatUtama: 'Menstimulasi kepekaan sensori, pengamatan sains alam, serta kesadaran ekologis sejak dini.',
    catatanKeamanan: 'Cuci dan jemur kerang/batu secara berkala serta dampingi anak agar tidak melempar batu atau biji saat bermain.',
  },
  {
    kategori: 'Kayu & Bambu',
    contohBahan: 'Balok unit, potongan kayu sisa pengrajin, stik es krim, sumpit bambu, batok kelapa, kentongan kecil.',
    manfaatUtama: 'Menguatkan kemampuan konstruksi spasial, keseimbangan, rekayasa jembatan, dan pengukuran.',
    catatanKeamanan: 'Pastikan ujung dan permukaan telah diamplas halus agar tidak ada serpihan tajam (splinter).',
  },
  {
    kategori: 'Plastik Aman',
    contohBahan: 'Tutup botol warna-warni, botol kemasan bersih, pipa paralon belah, sedotan kokoh, corong, gelas takar.',
    manfaatUtama: 'Ideal untuk pengelompokan warna, pola berulang (AB-AB), lintasan bola, dan eksperimen air.',
    catatanKeamanan: 'Gunakan plastik tebal bebas retak dan pastikan mulut botol atau tepi potongan paralon tidak tajam.',
  },
  {
    kategori: 'Kertas & Kardus',
    contohBahan: 'Kardus bekas kemasan, gulungan tisu/kertas, kertas koran, kertas kraft, kardus berlubang.',
    manfaatUtama: 'Mendorong imajinasi 3D, pembuatan maket kota, wayang siluet, dan alas proyek kolaboratif.',
    catatanKeamanan: 'Rekatkan tepi potongan kardus tebal dengan lakban kertas agar tangan anak tidak tergores.',
  },
  {
    kategori: 'Kain & Benang',
    contohBahan: 'Kain perca katun, flanel, pita, benang wol, tali rami, selendang tipis, saputangan.',
    manfaatUtama: 'Mendukung main peran dramatik, tenun mini, eksplorasi tekstur lembut, dan gerak ekspresif.',
    catatanKeamanan: 'Ajarkan penggunaan tali dan benang secara aman untuk mengikat atau menenun di meja kerja sentra.',
  },
  {
    kategori: 'Logam & Kemasan Kaleng',
    contohBahan: 'Sendok stainless, mangkuk kecil, tutup toples logam, kaleng biskuit bersih, kunci bekas tumpul.',
    manfaatUtama: 'Eksplorasi bunyi ritmis, eksperimen magnet, dan properti autentik sentra main peran dapur/toko.',
    catatanKeamanan: 'Wajib menutup bibir kaleng dengan lakban tebal atau pilih kaleng berbibir lipat halus.',
  },
  {
    kategori: 'Kaca & Keramik (TK A & B)',
    contohBahan: 'Kelereng besar, botol kaca tebal berisi air untuk nada musik, ubin keramik halus, cermin akrilik.',
    manfaatUtama: 'Melatih kehati-hatian, koordinasi presisi, serta pemahaman resonansi bunyi dan cahaya.',
    catatanKeamanan: 'Gunakan kaca tebal utuh hanya di bawah pengawasan aktif guru untuk kelompok usia 4–6 tahun.',
  },
];
