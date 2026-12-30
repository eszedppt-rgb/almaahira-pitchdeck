// Isi mengikuti Marketing Deck PPDB (versi 28 Desember 2026).
export const SCHOOL_CONTACTS = {
  putra: {
    label: 'Admin PPDB Putra',
    display: '0821-2209-0807',
    wa: '6282122090807',
    defaultMsg:
      'Assalamualaikum Admin PPDB Putra Al-Maahira IIBS Malang, saya ingin berkonsultasi mengenai informasi PPDB dan rincian biaya.',
  },
  putri: {
    label: 'Admin PPDB Putri',
    display: '0812-9103-6545',
    wa: '6281291036545',
    defaultMsg:
      'Assalamualaikum Admin PPDB Putri Al-Maahira IIBS Malang, saya ingin berkonsultasi mengenai informasi PPDB dan rincian biaya.',
  },
  mahadaly: {
    label: "Admin Ma'had Aly",
    display: '0815-5589-5922',
    wa: '6281555895922',
    defaultMsg:
      "Assalamualaikum Admin Ma'had Aly Al-Maahira, saya ingin menanyakan informasi program beasiswa pengkaderan musyrifah.",
  },
  email: 'info@al-maahiraiibs.sch.id',
  website: 'https://al-maahiraiibs.sch.id/',
  ppdbPortal: 'https://al-maahiraiibs.sch.id/ppdb.html',
  address:
    'Jl. Raya Karanglo, Perumahan Tirtasani Royal Resort, Karangploso Wetan, Desa Kepuharjo, Kec. Karangploso, Kab. Malang, Jawa Timur',
  accessNote: '5–8 menit dari Exit Tol Karanglo / Singosari',
  socials: [
    { label: 'Instagram', handle: '@almaahiraiibsmlg', url: 'https://www.instagram.com/almaahiraiibsmlg/' },
    { label: 'TikTok', handle: '@almaahiraiibsmlg', url: 'https://www.tiktok.com/@almaahiraiibsmlg' },
    { label: 'YouTube', handle: '@AlMaahiraIIBSMalang', url: 'https://www.youtube.com/@AlMaahiraIIBSMalang' },
  ],
};

export const PROFILE_FACTS = [
  { label: 'Berdiri', value: '2019', note: 'Angkatan perdana lulus 10 Juni 2023' },
  { label: 'Yayasan', value: 'Tazkiyatun Nafsi', note: 'Yayasan Pendidikan Malang, sejak 2006' },
  { label: 'Jenjang', value: 'SMP & SMA', note: 'NPSN 70002481 · 70003968' },
  { label: 'Akreditasi', value: 'A', note: 'SMP & SMA (BAN-S/M)' },
];

export const PROFILE_UNITS = [
  "Ma'had Aly Al-Maahira (Pengkaderan Musyrifah)",
  'Al-Maahira Language Center',
  'Travel Al-Maahira',
];

export const PROFILE_VISION =
  'Terwujudnya prestasi yang unggul, budaya ramah lingkungan, fokus pada Islamic Value, Excellent Academic, and Friendly Based Education berdasarkan Al-Qur’an dan As-Sunnah.';

export interface CalendarItem {
  id: string;
  label: string;
  title: string;
  description: string;
}

/** Mekanisme PPDB publik. Tanggal pasti gelombang belum ditetapkan → tidak ditulis. */
export const PPDB_CALENDAR: CalendarItem[] = [
  {
    id: 'indent-smp',
    label: 'Mulai kelas 4 SD',
    title: 'Indent jenjang SMP',
    description: 'Orang tua dapat mengamankan kursi SMP sejak ananda duduk di kelas 4 SD melalui sistem Indent / Rolling.',
  },
  {
    id: 'indent-sma',
    label: 'Mulai kelas 7 SMP',
    title: 'Indent jenjang SMA',
    description: 'Pendaftaran SMA dibuka sejak kelas 7 SMP — untuk santri internal maupun dari sekolah lain.',
  },
  {
    id: 'gelombang',
    label: '2 Gelombang',
    title: 'Ditutup saat kuota penuh',
    description: 'Setiap tahun ajaran terdiri dari 2 gelombang pendaftaran dan dapat ditutup sewaktu-waktu jika kuota terpenuhi.',
  },
  {
    id: 'tes',
    label: 'Offline / Online',
    title: 'Tes masuk fleksibel',
    description: 'Tes seleksi dapat diikuti di kampus atau secara online. Open Campus & tes on-spot juga digelar di beberapa kota.',
  },
];

export interface RegistrationStep {
  number: string;
  title: string;
  summary: string;
  note: string;
}

export const REGISTRATION_STEPS: RegistrationStep[] = [
  {
    number: '01',
    title: 'Konsultasi & Daftar Online',
    summary:
      'Hubungi Admin PPDB Putra atau Putri untuk memastikan ketersediaan kuota dan jadwal tes terbaru, lalu isi formulir pendaftaran melalui portal resmi PPDB.',
    note: 'Tersedia layanan konsultasi langsung via WhatsApp',
  },
  {
    number: '02',
    title: 'Tes Masuk (Offline / Online)',
    summary:
      'Calon santri mengikuti rangkaian seleksi masuk. Bagi keluarga di luar Malang atau luar pulau, tes tersedia secara online tanpa harus hadir ke kampus.',
    note: 'Fleksibel untuk peserta dari seluruh Indonesia & luar negeri',
  },
  {
    number: '03',
    title: 'Pengumuman Hasil Seleksi',
    summary:
      'Hasil kelulusan disampaikan langsung oleh panitia PPDB disertai informasi teknis tahapan daftar ulang dan rincian administrasi resmi.',
    note: 'Transparan melalui kanal resmi Admin PPDB',
  },
  {
    number: '04',
    title: 'Daftar Ulang & Persiapan Asrama',
    summary:
      'Menyelesaikan daftar ulang untuk mengunci kursi kuota, dilanjutkan panduan perlengkapan asrama, adaptasi bahasa, dan jadwal kedatangan santri baru.',
    note: 'Kursi dikunci setelah daftar ulang dikonfirmasi',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'indent',
    question: 'Kapan waktu terbaik mendaftar? Bagaimana sistem Indent / Rolling bekerja?',
    answer:
      'PPDB Al-Maahira menggunakan sistem Indent / Rolling yang terdiri dari 2 gelombang dan ditutup sewaktu-waktu apabila kuota terpenuhi. Orang tua sudah dapat mendaftarkan ananda sejak kelas 4 SD (untuk jenjang SMP) atau sejak kelas 7 SMP (untuk jenjang SMA).',
  },
  {
    id: 'biaya',
    question: 'Berapa biaya masuk dan SPP bulanan? Apa saja yang sudah termasuk?',
    answer:
      'Total gelombang 1 sekitar Rp38,1 juta untuk SMP dan Rp38,2 juta untuk SMA, sudah termasuk SPP bulan pertama. SPP bulanan Rp3.100.000 (SMP) dan Rp3.200.000 (SMA), mencakup makan 3x sehari, laundry seragam sekolah, asrama AC, keamanan, dan kebersihan. Biaya ini perkiraan, silakan pastikan ke Admin PPDB.',
  },
  {
    id: 'tes-online',
    question: 'Kami berdomisili di luar Malang / luar Jawa — apakah tes masuk bisa online?',
    answer:
      'Bisa. Seleksi masuk Al-Maahira tersedia dalam pilihan offline di kampus maupun online dari rumah. Santri Al-Maahira saat ini berasal dari berbagai daerah mulai Jawa Timur, Kalimantan, Sumatera, Sulawesi, Papua, hingga Johor, Malaysia.',
  },
  {
    id: 'hp-komunikasi',
    question: 'Apakah santri boleh membawa HP? Bagaimana orang tua berkomunikasi dengan anak?',
    answer:
      'Santri tidak diperkenankan membawa HP pribadi agar fokus pada ibadah, belajar, dan pergaulan sehat. Komunikasi dengan orang tua terjadwal 1 kali sepekan setiap hari Ahad (sekitar 20 menit) menggunakan HP resmi musyrifah/pengasuh.',
  },
  {
    id: 'kunjungan',
    question: 'Seberapa sering orang tua boleh menjenguk, dan kapan santri boleh izin pulang?',
    answer:
      'Orang tua dapat berkunjung 1 kali setiap bulan pada akhir pekan pukul 07.00–16.00 WIB. Adapun izin pulang di luar jadwal libur hanya diberikan untuk keperluan keluarga inti, yaitu sakit parah, meninggal dunia, pernikahan keluarga inti, atau ibadah umroh/haji.',
  },
  {
    id: 'bahasa',
    question: 'Anak saya belum lancar bahasa Inggris atau Arab, apakah akan kesulitan?',
    answer:
      'Tidak perlu khawatir. Meski bahasa pengantar harian menggunakan bahasa Inggris dan Arab, pada semester pertama Bahasa Indonesia tetap digunakan secara berdampingan sehingga santri baru dapat beradaptasi dengan nyaman dan bertahap.',
  },
  {
    id: 'makan-kesehatan',
    question: 'Bagaimana pola makan dan penanganan kesehatan santri di asrama?',
    answer:
      'Santri mendapatkan layanan makan teratur 3 kali sehari. Untuk kesehatan, kampus dilengkapi Al-Maahira Medical Center (AMC) beserta layanan perawatan gigi sehingga kondisi kesehatan santri terpantau dengan baik.',
  },
  {
    id: 'uang-saku',
    question: 'Bagaimana pengelolaan uang saku santri agar aman dan terkontrol?',
    answer:
      'Pengelolaan uang saku santri dapat dilakukan secara tunai maupun non-tunai melalui sistem E-Santri, sehingga transaksi harian di lingkungan kampus lebih tertib dan mudah dipantau.',
  },
  {
    id: 'laptop',
    question: 'Apakah santri membutuhkan laptop? Apa spesifikasi minimalnya?',
    answer:
      'Ya, untuk menunjang kegiatan belajar digital. Spesifikasi minimal yang dianjurkan adalah prosesor Intel Core i3 atau AMD Ryzen 3 Generasi 10 ke atas, RAM 8 GB, dan penyimpanan SSD 256 GB.',
  },
  {
    id: 'afiliasi',
    question: 'Apakah Al-Maahira berafiliasi dengan ormas keagamaan tertentu?',
    answer:
      'Tidak. Al-Maahira IIBS Malang berdiri di bawah Yayasan Pendidikan Tazkiyatun Nafsi Malang, tidak berafiliasi dengan ormas tertentu, dan menyelenggarakan pendidikan berlandaskan Al-Qur’an dan As-Sunnah dengan pendekatan Friendly Education.',
  },
];

export const HERO_METRICS = [
  { value: '1.666', label: 'Santri aktif dari penjuru nusantara dan lainnya' },
  { value: 'A', label: 'Akreditasi SMP & SMA (BAN-S/M)' },
  { value: '91,49%', label: 'Lolos PTN & PTLN (data 2026)' },
  { value: '169', label: 'Guru lulusan PTN & PTLN ternama' },
];

export const PROFILE_MISSION = [
  'Menanamkan aqidah, akhlak, dan muamalah berdasarkan Al-Qur’an & As-Sunnah',
  'Menyiapkan generasi penghafal Al-Qur’an yang mutqin dan berkarakter',
  'Meningkatkan kompetensi guru untuk prestasi akademik nasional & internasional',
  'Membangun budaya sekolah yang ramah anak dan ramah lingkungan',
  'Membekali keterampilan hidup (life skills) sesuai minat & bakat santri',
];

export const PARENT_CONCERNS = [
  {
    id: 'gadget',
    tag: 'Fokus belajar',
    concern: 'Khawatir ananda terlalu lekat dengan gadget?',
    solution:
      'Santri bebas HP. Hari diisi ritme teratur pukul 03.00–21.00, dari ibadah dan belajar hingga olahraga dan ekskul bersama teman.',
    proof: 'Telepon 1×/pekan tiap Ahad lewat HP pengasuh',
  },
  {
    id: 'seimbang',
    tag: 'Agama & akademik',
    concern: 'Ingin ananda hafal Al-Qur’an tanpa tertinggal peluang kampus terbaik?',
    solution:
      'Tahfidz 5–30 juz berjalan bersama Kurikulum Nasional, bimbel TKA dan UTBK mulai kelas 10, serta program TOEFL.',
    proof: '91,49% lolos PTN & PTLN · 80% eligible lolos SNBP 2026',
  },
  {
    id: 'adaptasi',
    tag: 'Kenyamanan asrama',
    concern: 'Takut ananda kangen rumah, sakit, atau kaget dengan bahasa asing?',
    solution:
      'Semester 1 adalah masa adaptasi bilingual bertahap. Ada makan 3×/hari, klinik AMC, Dental Care, dan pendampingan penuh para pengasuh.',
    proof: 'Kunjungan orang tua 1×/bulan',
  },
  {
    id: 'akses',
    tag: 'Luar kota & seleksi',
    concern: 'Tinggal di luar Malang atau luar Jawa?',
    solution: 'Tes seleksi masuk dapat diikuti secara online dari rumah. Kampus hanya sekitar 5–8 menit dari Exit Tol Karanglo / Singosari.',
    proof: 'Pendaftar datang dari 34 provinsi & 6 negara',
  },
];

export const PROGRAMS = [
  {
    id: 'smp',
    badges: ['SMP', 'TOEFL Junior'],
    title: 'Akademik SMP',
    description: 'Fondasi akademik dan bahasa di Junior High School, dengan Kurikulum Nasional pendekatan Deep Learning.',
    highlights: [
      'Bimbingan belajar intensif & try out TKA',
      'Islamic Studies: Aqidah, Akhlak, Siroh, Hadits, Fiqih',
      'TOEFL Junior Program, English & Arabic Short Speech',
      'Arabic Morning & Integrated Project Learning',
    ],
  },
  {
    id: 'sma',
    badges: ['SMA', 'TOEFL ITP'],
    title: 'Akademik SMA',
    description: 'Senior High School yang menyiapkan santri menembus PTN, PTLN, dan sekolah kedinasan sejak kelas 10.',
    highlights: [
      'Sukses TKA & UTBK, bimbel mulai dari kelas 10',
      'Overseas Study Preparation & persiapan kedinasan',
      'Islamic Studies: Aqidah, Akhlak, Siroh, Hadits, Fiqih',
      'TOEFL ITP Program & Arabic Morning',
    ],
  },
  {
    id: 'tahfidz',
    badges: ['5–30 Juz', 'Sertifikasi Kemenag'],
    title: 'Tahfidz & Kepesantrenan',
    description: 'Hafalan berjenjang dengan ujian terbuka dan kajian kitab di lingkungan asrama.',
    highlights: [
      'Tasmi’ & ujian terbuka tahfidz',
      'Murokkaz, kajian kitab & mohadhoroh bahasa Arab',
      'Al-Maahira Mengajar Al-Qur’an (SMA)',
      'Pelatihan imam & khatib (putra)',
    ],
  },
  {
    id: 'karakter',
    badges: ['Asrama', 'Leadership'],
    title: 'Karakter & Kemandirian',
    description: 'Pembinaan akhlak dan kepemimpinan yang dijalani setiap hari, bukan hanya diajarkan.',
    highlights: [
      'Isyraf: pembinaan kamar & kemandirian',
      'Pembinaan akhlak & Leadership Improvement',
      'Organisasi: OSMAA, Aliorsy (SMP), ASA (SMA) & Dewan Penggalang Pramuka',
    ],
  },
  {
    id: 'pendukung',
    badges: ['Lomba', 'Pengabdian'],
    title: 'Program Pendukung',
    description: 'Ruang untuk berlomba, mengabdi, dan belajar langsung di luar kelas.',
    highlights: [
      'Pembinaan olimpiade & lomba eksternal',
      'ALFATEA (SMP) & AMN, Mengabdi untuk Negeri (SMA)',
      'Charity Program, Class Meeting, Éclair Event & Student Bazaar',
    ],
  },
];

export const LIVE_SLOTS = [
  { hari: 'Selasa & Kamis', jam: '16.00 – 17.30 WIB' },
  { hari: 'Sabtu & Ahad', jam: '09.00 – 10.30 WIB' },
];

export const EKSKUL: Record<'smp' | 'sma', { siapa: string; daftar: string[] }[]> = {
  smp: [
    { siapa: 'SMP Putra', daftar: ['Pramuka', 'Tapak Suci', 'Basket', 'Mini Soccer', 'Voli', 'Tenis Meja', 'Robotik', 'Desain Grafis'] },
    {
      siapa: 'SMP Putri',
      daftar: ['Basket', 'Badminton', 'Silat', 'Taekwondo', 'Paskibraka', 'Science Club', 'English Club', 'Public Speaking', 'Paduan Suara', 'Fotografi', 'Fashion', 'Cooking Class', 'Handicraft'],
    },
  ],
  sma: [
    { siapa: 'SMA Putra', daftar: ['Pramuka (wajib)', 'Tapak Suci (wajib)', 'Futsal', 'Basket', 'Panahan', 'Robotik', 'Desain Grafis', 'Karya Tulis Ilmiah'] },
    {
      siapa: 'SMA Putri',
      daftar: ['Pramuka & Pecinta Alam', 'Basket', 'Panahan', 'Pencak Silat', 'AI', 'Web Design', 'Desain Grafis', 'Karya Tulis Ilmiah', 'Medical', 'Entrepreneur', 'Fotografi', 'Kesastraan', 'Cooking', 'Handicraft'],
    },
  ],
};

export const ACHIEVEMENTS = [
  { id: 'smp', year: '3 semester terakhir', metric: '1.175 Medali', caption: 'Medali SMP Al-Maahira', detail: 'Olimpiade Matematika, Seni Rupa Cambridge Factor, Horseback Archery Malaysia, MTQ Nasional & Juara Umum 2 Pencak Silat Liga Pelajar 2026.' },
  { id: 'awmsc', year: 'Maret 2026', metric: '57 Negara', caption: 'Asia World Muslim Student Competition', detail: 'Prestasi tingkat internasional pada Global Round Malaysia bersama delegasi pelajar dari 57 negara.' },
  { id: 'tka-smp', year: 'Juni 2026', metric: 'TKA SMP', caption: 'Melampaui rerata Jawa Timur & nasional', detail: 'Rerata Bahasa Indonesia, Matematika, dan total nilai TKA SMP 2026.' },
  { id: 'sma', year: '3 semester terakhir', metric: '882 Medali', caption: 'Medali SMA Al-Maahira', detail: 'Juara Umum Olimpiade Sosiologi Indonesia UPI, Robotik IISRO, inovasi Malaysia, Taekwondo Super Fight 4 & Golden Ticket IPB.' },
  { id: 'tasmi', year: 'Agustus 2026', metric: '159 Santri', caption: 'Tasmi’ Akbar 5–30 Juz', detail: 'Setoran terbuka dengan sertifikasi Kemenag. Tiga terbaik menuntaskan 30 juz bil ghoib.' },
  { id: 'toefl', year: 'Rekam jejak', metric: 'TOEFL 653', caption: 'Skor TOEFL ITP tertinggi', detail: 'Disusul 587 dan 583 sejak angkatan perdana, serta skor UTBK sempurna 1000 di Penalaran Matematika.' },
];

/** Hasil TKA SMA 2026. Sumber: DKHTKA, dicetak 25 Desember 2026. Nama sekolah lain & nama siswa sengaja tidak ditulis. */
export const TKA_PERINGKAT = [
  { mapel: 'Bahasa Inggris', kita: '735,97', rerata: '613,83', selisih: '+122,14', ke: 2 },
  { mapel: 'Bahasa Indonesia', kita: '651,11', rerata: '581,21', selisih: '+69,90', ke: 2 },
  { mapel: 'Matematika', kita: '605,11', rerata: '521,12', selisih: '+83,99', ke: 3 },
  { mapel: 'Keseluruhan', kita: '649,94', rerata: '566,47', selisih: '+83,47', ke: 3 },
];

export const TKA_ISTIMEWA: [string, number][] = [
  ['Bahasa Inggris', 123], ['Bahasa Indonesia', 29], ['Matematika', 22], ['Sosiologi', 11], ['Biologi', 9], ['Kimia', 6],
  ['Ekonomi', 5], ['Matematika Tk. Lanjut', 4], ['Fisika', 4], ['Geografi', 2], ['Bahasa Arab', 2], ['Sejarah', 1],
];

export const ALUMNI_STATS = [
  { id: 'snbp', chip: 'SNBP 2026', stat: '80%', judul: 'Eligible lolos SNBP', teks: '51 dari 64 santri eligible lolos seleksi SNBP 2026.', kampus: 'UB · UNESA · ITS · UNAIR · UNDIP · UGM · UIN Malang' },
  { id: 'ptn', chip: 'Data 2026', stat: '91,49%', judul: 'Lolos PTN & PTLN', teks: 'Lulusan SMA Al-Maahira menembus universitas terbaik dalam negeri dan kampus ternama dunia.', kampus: 'UI · ITB · UGM · UB · UNAIR · IPB · UNS · UNDIP · ITS · UPI · UNHAS · UM' },
  { id: 'luar', chip: 'Angkatan 3', stat: '13', judul: 'Alumni di kampus luar negeri', teks: 'Melanjutkan studi ke Jepang, Malaysia, dan Australia.', kampus: 'Kyoto · Tokyo International · Monash · Curtin' },
];

export const ALUMNI_UNIVERSITIES = [
  'Kyoto University', 'Universitas Indonesia', 'Leiden University', 'Institut Teknologi Bandung', 'Xiamen University', 'Universitas Gadjah Mada',
  'Universitas Al-Azhar Mesir', 'Universitas Airlangga', 'Monash University', 'Institut Pertanian Bogor', 'Curtin University', 'Universitas Brawijaya',
  'University of South Australia', 'ITS Surabaya', 'Tokyo International University', 'Universitas Diponegoro', 'University Malaya-Wales', 'Universitas Sebelas Maret',
  'APU Malaysia', 'Universitas Hasanuddin', 'UTM Malaysia', 'Universitas Pendidikan Indonesia', 'Universitas Negeri Malang',
];

export const STUDENTS = [
  { unit: 'SMP', total: 976, kelas: [{ nama: 'Kelas 7', ket: 'Putri 252 · Putra 62', n: 314 }, { nama: 'Kelas 8', ket: 'Putri 236 · Putra 63', n: 299 }, { nama: 'Kelas 9', ket: 'Putri 306 · Putra 57', n: 363 }] },
  { unit: 'SMA', total: 690, kelas: [{ nama: 'Kelas 10', ket: '10 rombel', n: 238 }, { nama: 'Kelas 11', ket: '12 rombel', n: 242 }, { nama: 'Kelas 12', ket: '11 rombel', n: 210 }] },
];

export const STUDENT_REGIONS = ['Jawa Timur & seluruh Jawa', 'Kalimantan', 'Sumatera', 'Sulawesi', 'Papua, Maluku & Nusa Tenggara', 'Johor, Malaysia'];

const BIAYA_SAMA: [string, string, number, string][] = [
  ['Biaya pengembangan', '', 26_500_000, 'Sekali untuk 3 tahun, dibayar di awal'],
  ['Fasilitas santri', '3 stel seragam sekolah, 1 seragam olahraga, 1 seragam Ulumudin, 1 jas almamater', 2_300_000, 'Setelah dinyatakan lolos tes masuk'],
  ['Dana penunjang program', 'Ekstrakurikuler, field trip, outing class, megacamp, pengembangan kepribadian', 3_200_000, 'Per tahun'],
  ['Buku sekolah & kepesantrenan', '', 3_000_000, 'Per tahun'],
];
const SPP = (n: number): [string, string, number, string] => [
  'SPP bulan Juli 2027',
  'Makan 3x sehari, laundry seragam sekolah, asrama AC, dispenser & single bed, keamanan & kebersihan, biaya sekolah',
  n,
  'Setiap bulan, sebelum tanggal 10',
];

export const BIAYA = {
  smp: { baris: [SPP(3_100_000), ...BIAYA_SAMA], gelombang2: 'Rp43.100.000', potongan: '', belum: ['Wisuda', 'Outing luar Malang', 'Perpisahan', 'Overseas', 'Murakkaz Al-Qur’an'] },
  sma: {
    baris: [SPP(3_200_000), ...BIAYA_SAMA],
    gelombang2: 'Rp43.200.000',
    potongan: 'Potongan Rp6.000.000 bagi pendaftar dari SMP Al-Maahira (kuota terbatas)',
    belum: ['Wisuda', 'Outing luar Malang', 'Perpisahan', 'Overseas', 'Murakkaz Al-Qur’an', 'Tes TOEFL', 'Bimbel', 'Persiapan PTN & PTLN'],
  },
};

export const BIAYA_KETENTUAN = [
  'Biaya pendaftaran sekitar Rp600.000 (kode unik di akhir sesuai tahun masuk)',
  'Setelah lolos seleksi, bayar minimal 50% dari total. Jika belum, berpindah ke kuota cadangan',
  'Pelunasan sesuai ketentuan di SK masing-masing santri',
  'Tidak dapat dikembalikan atau dialihkan, kecuali kematian',
  'Daftar ulang kenaikan kelas, termasuk SPP, mengikuti biaya tahun ajaran baru',
];

export const BEASISWA_JADWAL = [
  { tanggal: '1–15 Januari 2027', acara: 'Pendaftaran online' },
  { tanggal: '17 Januari 2027', acara: 'Seleksi tulis dan psikotes' },
  { tanggal: '7 Februari 2027', acara: 'Tes kesehatan' },
  { tanggal: '21 Februari 2027', acara: 'Pengumuman penerima beasiswa' },
];
