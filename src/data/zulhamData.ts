export interface EducationItem {
  id: string;
  level: string;
  period: string;
  institution: string;
  major: string;
  description: string;
}

export interface CertificationItem {
  id: string;
  year: string;
  title: string;
  organizer: string;
  program: string;
  description: string;
}

export interface TeachingExperienceItem {
  id: string;
  period: string;
  role: string;
  context: string;
  location: string;
  summary: string;
  points: string[];
}

export interface SkillTopicItem {
  id: string;
  title: string;
  subtitle: string;
  topics: string;
  iconName: 'code' | 'network' | 'cpu' | 'database' | 'layers' | 'shield';
  accentTint: string;
  iconColor: string;
  barWidth: string;
}

export type ProjectCategory = 'semua' | 'sekolah' | 'layanan' | 'organisasi';

export interface WebProjectItem {
  id: string;
  title: string;
  shortSubtitle: string;
  category: Exclude<ProjectCategory, 'semua'>;
  categoryLabel: string;
  description: string;
  tikRelevance: string;
  features: string[];
  theme: 'rfid' | 'pelanggaran' | 'dana-desa' | 'paduan-suara' | 'edocument' | 'pariwisata' | 'majalah' | 'osis';
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
}

export const PROFILE = {
  firstName: 'Zulham',
  lastName: 'Abidin',
  fullName: 'Zulham Abidin',
  monogram: 'ZA',
  roleLabel: 'Guru Informatika & Pengembang Web',
  age: 24,
  location: 'Gowa & Makassar, Sulawesi Selatan',
  email: 'zulham.abidin@email.com',
  phoneDisplay: '+62 8xx-xxxx-xxxx',
  heroPortrait: '/src/assets/images/zulham_hero_portrait_1797787568647.jpg',
  heroPortraitAlt: 'Foto potret Zulham Abidin',
  aboutPhoto: '/src/assets/images/zulham_about_laptop_1797787571002.jpg',
  aboutPhotoAlt: 'Zulham Abidin sedang bekerja menggunakan laptop di ruang belajar',
  aboutParagraph:
    'Saya Zulham Abidin, 24 tahun, seorang pendidik Informatika dan pengembang web dari Indonesia. Ketertarikan saya pada dunia pembuatan website dimulai sejak usia 18 tahun, yang membawa saya menempuh pendidikan Teknik Informatika dan Komputer di Universitas Negeri Makassar (2019–2023) hingga melanjutkan Program Pendidikan Profesi Guru (PPG) Prajabatan Gelombang 2 Bidang Studi Informatika (2024–2025). Dengan pengalaman nyata membangun berbagai sistem informasi berbasis web, saya berkomitmen menghadirkan pembelajaran Informatika yang terstruktur, relevan dengan kebutuhan industri, dan mudah dipahami oleh peserta didik.',
  aboutHighlights: [
    { value: '8+', label: 'Proyek Website TIK' },
    { value: 'PPG', label: 'Prajabatan Gel. 2 UNM' },
    { value: '2024', label: 'Sertifikasi DTS Kominfo' },
  ],
};

export const EDUCATION_HISTORY: EducationItem[] = [
  {
    id: 'edu-ppg',
    level: 'Pendidikan Profesi Guru',
    period: '2024 – 2025',
    institution: 'Universitas Negeri Makassar',
    major: 'Program Studi Pendidikan Profesi Guru (PPG), Prajabatan Gelombang 2 · Bidang Studi Informatika',
    description:
      'Memperdalam pedagogik Informatika, perancangan modul ajar berdiferensiasi, asesmen autentik berbasis proyek, serta praktik mengajar terbimbing di lingkungan sekolah.',
  },
  {
    id: 'edu-s1',
    level: 'Perguruan Tinggi (S1)',
    period: 'Agustus 2019 – September 2023',
    institution: 'Universitas Negeri Makassar',
    major: 'Jurusan Teknik Informatika dan Komputer',
    description:
      'Berfokus pada rekayasa perangkat lunak, pemrograman web, basis data, jaringan komputer, dan pendidikan teknologi informasi.',
  },
  {
    id: 'edu-smk',
    level: 'Sekolah Menengah Kejuruan',
    period: '2016 – 2019',
    institution: 'SMK Negeri 4 Gowa',
    major: 'Jurusan Teknik Komputer dan Jaringan',
    description:
      'Membangun fondasi kuat pada perakitan perangkat keras, instalasi jaringan lokal (LAN), sistem operasi, serta dasar administrasi server.',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'cert-dts-2024',
    year: '2024',
    title: 'Junior Web Developer Batch 4',
    organizer: 'Balai Besar Pengembangan SDM dan Penelitian Komunikasi dan Informatika Makassar',
    program: 'Vocational School Graduate Academy · Digital Talent Scholarship (DTS) 2024',
    description:
      'Pelatihan dan uji kompetensi pengembangan aplikasi web terstruktur mencakup perancangan antarmuka responsif, logika pemrograman sisi server, serta pengelolaan basis data.',
  },
];

export const TEACHING_EXPERIENCES: TeachingExperienceItem[] = [
  {
    id: 'teach-ppl',
    period: '2024 – 2025',
    role: 'Mahasiswa Praktikan / Guru Informatika (PPL PPG)',
    context: 'Program Pendidikan Profesi Guru Prajabatan · UNM',
    location: 'Sulawesi Selatan',
    summary:
      'Melaksanakan perencanaan perangkat ajar, praktik pembelajaran di kelas, serta evaluasi hasil belajar pada mata pelajaran Informatika melalui pendekatan berbasis proyek.',
    points: [
      'Menyusun modul ajar, LKPD interaktif, dan asesmen formatif sesuai Kurikulum Merdeka.',
      'Membimbing siswa dalam memahami logika pemrograman, literasi digital, dan pembuatan karya web sederhana.',
      'Berkolaborasi dengan guru pamong dan dosen pembimbing dalam refleksi peningkatan kualitas pembelajaran.',
    ],
  },
  {
    id: 'teach-mentor',
    period: '2021 – Sekarang',
    role: 'Pengembang Web & Mentor Teknis Proyek',
    context: 'Kolaborasi Institusi & Pembinaan Mandiri',
    location: 'Makassar & Gowa',
    summary:
      'Mendampingi proses perancangan dan implementasi aplikasi web untuk kebutuhan sekolah, organisasi kemahasiswaan, hingga layanan publik desa dan daerah.',
    points: [
      'Memperkenalkan alur kerja pengembangan web mulai dari analisis kebutuhan, perancangan basis data, hingga pengujian.',
      'Membantu pengguna akhir memahami cara mengelola data dan operasional sistem informasi secara mandiri.',
    ],
  },
];

export const SKILL_TOPICS: SkillTopicItem[] = [
  {
    id: 'skill-web',
    title: 'Pengembangan Web',
    subtitle: 'HTML, CSS, JavaScript & Backend',
    topics: 'Perancangan halaman responsif, antarmuka pengguna, dan aplikasi web dinamis.',
    iconName: 'code',
    accentTint: '#FFF1F2',
    iconColor: '#DC1C28',
    barWidth: 'w-[92%]',
  },
  {
    id: 'skill-network',
    title: 'Jaringan Komputer',
    subtitle: 'Dasar TKJ, LAN & Konektivitas',
    topics: 'Topologi jaringan, konfigurasi dasar perangkat, serta pemecahan masalah koneksi.',
    iconName: 'network',
    accentTint: '#EFF6FF',
    iconColor: '#1D4ED8',
    barWidth: 'w-[86%]',
  },
  {
    id: 'skill-algo',
    title: 'Algoritma & Logika',
    subtitle: 'Berpikir Komputasional',
    topics: 'Dekomposisi masalah, pseudocode, flowchart, dan struktur kontrol pemrograman.',
    iconName: 'cpu',
    accentTint: '#F5F3FF',
    iconColor: '#6D28D9',
    barWidth: 'w-[88%]',
  },
  {
    id: 'skill-db',
    title: 'Basis Data & SI',
    subtitle: 'Perancangan Data & CRUD',
    topics: 'Pemodelan relasional, normalisasi dasar, kueri SQL, dan pelaporan data terstruktur.',
    iconName: 'database',
    accentTint: '#FFF7ED',
    iconColor: '#C2410C',
    barWidth: 'w-[85%]',
  },
  {
    id: 'skill-doc',
    title: 'Aplikasi Perkantoran & TIK',
    subtitle: 'E-Document & Kolaborasi',
    topics: 'Pengolahan dokumen digital, arsip elektronik, serta presentasi multimedia pembelajaran.',
    iconName: 'layers',
    accentTint: '#ECFDF5',
    iconColor: '#047857',
    barWidth: 'w-[90%]',
  },
  {
    id: 'skill-safety',
    title: 'Literasi & Etika Digital',
    subtitle: 'Keamanan Data & Warga Digital',
    topics: 'Kesadaran privasi, keamanan akun, verifikasi informasi, dan pemanfaatan internet sehat.',
    iconName: 'shield',
    accentTint: '#F8FAFC',
    iconColor: '#0F172A',
    barWidth: 'w-[84%]',
  },
];

export const WEB_PROJECTS: WebProjectItem[] = [
  {
    id: 'proj-rfid',
    title: 'Sistem Absensi Berbasis Website Menggunakan RFID Reader',
    shortSubtitle: 'Otomasi presensi siswa terintegrasi kartu RFID',
    category: 'sekolah',
    categoryLabel: 'Sekolah & Pendidikan',
    description:
      'Aplikasi web pencatatan kehadiran otomatis yang terhubung dengan perangkat pembaca kartu RFID untuk mempercepat proses presensi harian serta memudahkan rekapitulasi laporan secara akurat.',
    tikRelevance:
      'Contoh nyata integrasi perangkat keras (IoT dasar) dengan aplikasi web dan basis data dalam pembelajaran Informatika.',
    features: [
      'Pencatatan masuk dan pulang otomatis melalui pemindaian kartu RFID.',
      'Dashboard rekap kehadiran harian, mingguan, dan bulanan.',
      'Pengelolaan data siswa, kelas, serta riwayat keterlambatan.',
    ],
    theme: 'rfid',
  },
  {
    id: 'proj-pelanggaran',
    title: 'Sistem Pencatatan dan Pelaporan Pelanggaran Siswa',
    shortSubtitle: 'Digitalisasi poin kedisiplinan dan laporan BK',
    category: 'sekolah',
    categoryLabel: 'Sekolah & Pendidikan',
    description:
      'Platform berbasis web untuk membantu guru dan bimbingan konseling mencatat pelanggaran tata tertib, menghitung akumulasi poin secara transparan, dan mencetak laporan pembinaan siswa.',
    tikRelevance:
      'Studi kasus manajemen data terstruktur, hak akses pengguna, dan pelaporan berbasis sistem informasi sekolah.',
    features: [
      'Pencatatan kategori pelanggaran dan bobot poin secara otomatis.',
      'Riwayat pembinaan serta cetak laporan tindak lanjut untuk orang tua.',
      'Pemisahan hak akses antara admin, guru, dan konselor.',
    ],
    theme: 'pelanggaran',
  },
  {
    id: 'proj-dana-desa',
    title: 'Sistem Informasi Pengelolaan Dana Desa',
    shortSubtitle: 'Transparansi anggaran dan realisasi kegiatan desa',
    category: 'layanan',
    categoryLabel: 'Layanan & Desa',
    description:
      'Aplikasi administrasi keuangan tingkat desa yang dirancang untuk mendokumentasikan perencanaan anggaran, pencatatan realisasi program, serta laporan pertanggungjawaban yang rapi.',
    tikRelevance:
      'Melatih logika perhitungan data, validasi formulir, dan tata kelola informasi layanan publik.',
    features: [
      'Pengelompokan sumber pendapatan dan rincian belanja per program.',
      'Pemantauan progres serapan anggaran secara ringkas.',
      'Penyusunan arsip laporan pertanggungjawaban berkala.',
    ],
    theme: 'dana-desa',
  },
  {
    id: 'proj-paduan-suara',
    title: 'Unit Kegiatan Paduan Suara Universitas Negeri Makassar',
    shortSubtitle: 'Portal profil resmi, kegiatan, dan arsip dokumentasi',
    category: 'organisasi',
    categoryLabel: 'Organisasi & Publikasi',
    description:
      'Website profil organisasi kemahasiswaan yang menampilkan informasi kepengurusan, jadwal latihan dan pertunjukan, galeri dokumentasi, serta informasi keanggotaan.',
    tikRelevance:
      'Penerapan desain web responsif, struktur navigasi yang jelas, dan publikasi informasi organisasi.',
    features: [
      'Halaman profil organisasi, visi misi, dan struktur pengurus.',
      'Publikasi agenda konser, berita kegiatan, dan galeri foto.',
      'Formulir informasi dan pendaftaran anggota baru.',
    ],
    theme: 'paduan-suara',
  },
  {
    id: 'proj-edocument',
    title: 'E-Document',
    shortSubtitle: 'Pengarsipan dan pencarian dokumen elektronik terpusat',
    category: 'layanan',
    categoryLabel: 'Layanan & Desa',
    description:
      'Sistem pengelolaan arsip digital berbasis web untuk menyimpan, mengelompokkan, dan menemukan kembali surat maupun dokumen penting secara cepat dan aman.',
    tikRelevance:
      'Implementasi konsep manajemen file digital, pengindeksan metadata, dan efisiensi administrasi perkantoran.',
    features: [
      'Unggah dan kategorisasi dokumen masuk maupun dokumen keluar.',
      'Fitur pencarian cepat berdasarkan nomor, judul, atau tanggal arsip.',
      'Riwayat penyimpanan yang tertata untuk memudahkan audit berkas.',
    ],
    theme: 'edocument',
  },
  {
    id: 'proj-epariwisata',
    title: 'E-PARIWISATA Kabupaten Soppeng',
    shortSubtitle: 'Katalog informasi destinasi wisata daerah',
    category: 'layanan',
    categoryLabel: 'Layanan & Desa',
    description:
      'Website promosi dan direktori wisata daerah yang menyajikan deskripsi destinasi, foto lokasi, fasilitas umum, dan panduan kunjungan bagi wisatawan.',
    tikRelevance:
      'Pemanfaatan teknologi web dalam promosi potensi lokal dan literasi media digital daerah.',
    features: [
      'Katalog destinasi wisata lengkap dengan kategori dan detail lokasi.',
      'Tampilan responsif untuk kemudahan akses melalui ponsel.',
      'Panel pengelolaan konten artikel wisata dan galeri foto.',
    ],
    theme: 'pariwisata',
  },
  {
    id: 'proj-majalah',
    title: 'Majalah Nusantara',
    shortSubtitle: 'Portal publikasi artikel dan bacaan digital',
    category: 'organisasi',
    categoryLabel: 'Organisasi & Publikasi',
    description:
      'Platform majalah digital berbasis web untuk menayangkan artikel, liputan, dan rubrik tematik dengan tampilan baca yang nyaman di berbagai ukuran layar.',
    tikRelevance:
      'Pengembangan kemampuan tata letak editorial digital, manajemen konten, dan etika publikasi daring.',
    features: [
      'Pengelompokan artikel berdasarkan rubrik dan edisi terbaru.',
      'Antarmuka baca bersih dengan fokus pada keterbacaan tipografi.',
      'Manajemen penulisan dan penerbitan konten terstruktur.',
    ],
    theme: 'majalah',
  },
  {
    id: 'proj-osis',
    title: 'Sistem Informasi Organisasi Siswa Intra Sekolah (OSIS)',
    shortSubtitle: 'Pusat informasi kegiatan dan aspirasi siswa',
    category: 'sekolah',
    categoryLabel: 'Sekolah & Pendidikan',
    description:
      'Website informasi kegiatan OSIS yang memfasilitasi publikasi program kerja, pengumuman acara sekolah, dokumentasi kepanitiaan, serta wadah komunikasi siswa.',
    tikRelevance:
      'Contoh proyek kolaboratif siswa untuk memperkenalkan tata kelola web organisasi di lingkungan sekolah.',
    features: [
      'Informasi struktur pengurus dan agenda program kerja OSIS.',
      'Papan pengumuman digital dan dokumentasi kegiatan sekolah.',
      'Kanal penyampaian ide maupun aspirasi siswa secara tertib.',
    ],
    theme: 'osis',
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'gal-1',
    src: '/src/assets/images/gallery_computer_lab_1797787570612.jpg',
    alt: 'Suasana pembelajaran Informatika di laboratorium komputer sekolah',
    title: 'Pembelajaran di Laboratorium Komputer',
    caption: 'Suasana praktik Informatika berbasis komputer yang tertib, kolaboratif, dan fokus pada pemahaman konsep.',
  },
  {
    id: 'gal-2',
    src: '/src/assets/images/gallery_network_workshop_1797787569325.jpg',
    alt: 'Perangkat praktik jaringan komputer dengan switch dan kabel LAN',
    title: 'Praktik Jaringan & Perangkat Keras',
    caption: 'Pengenalan perangkat jaringan komputer, pengkabelan LAN, dan konfigurasi konektivitas dasar.',
  },
  {
    id: 'gal-3',
    src: '/src/assets/images/gallery_web_coding_1797787571492.jpg',
    alt: 'Meja kerja pengembangan antarmuka web dan sketsa wireframe',
    title: 'Perancangan & Pengembangan Web',
    caption: 'Proses pembuatan rancangan antarmuka (wireframe) hingga implementasi aplikasi web fungsional.',
  },
];

export const PROJECT_TABS: { id: ProjectCategory; label: string }[] = [
  { id: 'semua', label: 'Semua' },
  { id: 'sekolah', label: 'Sekolah' },
  { id: 'layanan', label: 'Layanan & Desa' },
  { id: 'organisasi', label: 'Organisasi & Media' },
];
