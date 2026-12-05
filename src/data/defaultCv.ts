import { CvData } from '../types/cv';

export const defaultCvData: CvData = {
  fullName: 'ZAKI YUSRON HASYIMMI',
  subtitle: 'Fullstack Web & Mobile Developer',
  photoUrl: `${import.meta.env.BASE_URL}profile.jpg`,
  email: 'naooolaf@gmail.com',
  address:
    'Komplek Bumi Sari Indah Blok C39 RT 2 RW 17, Kel. Manggahang, Kec. Baleendah',
  phone: '083861669565',
  github: 'github.com/zysrnh',
  website: 'https://zysrnh.github.io/MiniPortofolio_UTS/',
  about:
    'Mahasiswa S1 Teknik Informatika (Semester 3) di Institut Digital Ekonomi LPKIA sekaligus Fullstack Web & Mobile Developer dengan pengalaman lebih dari 1 tahun (sejak Agustus 2025). Terbiasa membangun aplikasi web dan mobile modern menggunakan Laravel/Blade, React, TypeScript, Inertia.js, Tailwind CSS, serta Flutter/Dart untuk sistem pemerintahan, portal akademik, event, dan bisnis.',
  skills: [
    'Laravel & PHP (Blade, REST API)',
    'React, TypeScript & Inertia.js',
    'Tailwind CSS & Responsive UI',
    'JavaScript (ES6+) & DOM',
    'Flutter / Dart (Mobile App)',
    'MySQL, PostgreSQL & Perancangan Database',
    'Git & GitHub',
    'AI-Assisted & Agentic Development',
    'Problem Solving & Analitis',
    'Kerja Tim & Komunikasi',
    'Manajemen Waktu & Adaptif',
  ],
  languages: [
    { id: 'lang-1', name: 'Indonesia', level: 'Aktif' },
    { id: 'lang-2', name: 'Inggris', level: 'Menengah' },
  ],
  education: [
    {
      id: 'edu-5',
      institution: 'RA Al-Anijiyyah',
      degree: '',
      gpa: '',
      period: '2011-2013',
    },
    {
      id: 'edu-4',
      institution: "MI Mathla'ul Huda Baleendah",
      degree: '',
      gpa: '',
      period: '2013-2019',
    },
    {
      id: 'edu-3',
      institution: 'MTs Negeri 1 Bandung',
      degree: '',
      gpa: '',
      period: '2019-2022',
    },
    {
      id: 'edu-2',
      institution: 'SMKN 7 Baleendah',
      degree: 'Rekayasa Perangkat Lunak',
      gpa: '',
      period: '2022-2025',
    },
    {
      id: 'edu-1',
      institution: 'Institut Digital Ekonomi LPKIA',
      degree: 'S1 Teknik Informatika',
      gpa: '',
      period: '2025-Sekarang',
    },
  ],
  experience: [
    {
      id: 'exp-1',
      company: 'Cyberlabs',
      role: 'Freelance Fullstack Web & Mobile Developer',
      period: 'Agu 2025-Sekarang',
      description:
        '- Membangun sistem informasi instansi & bisnis (SIKTN, Patenpakminko, Nawasena CRM, Ikhlas Arsip, Smadiment, Mitsubishi) dengan Laravel & Blade.\n- Mengembangkan sistem event, absensi & registrasi (Absensi Kadin, Asita Meeting, Hipmi Jabar, BNI & ISMI Registration, Tahura Hunt Venture).\n- Membuat aplikasi mobile scanner pendamping menggunakan Flutter/Dart (Asita Mobile Scan & Mitsubishi Mobile).',
    },
    {
      id: 'exp-2',
      company: 'Proyek Independen & Instansi',
      role: 'Freelance Web & Mobile Developer',
      period: 'Agu 2025-Sekarang',
      description:
        '- Mengembangkan ekosistem portal akademik IAI Persis (Perpustakaan, MBKM, Pasca, Penerbitan, PMB, PIAUD, e-SPMI, SIM Microteaching).\n- Membangun aplikasi web & simulasi modern seperti CoreTax Simulator (React & Laravel), YScrapy, NaooLift, dan CV Maker.\n- Merancang web portofolio interaktif (MiniPortofolio & NaooPortofolio) serta aplikasi mobile Naoo App (Flutter).',
    },
    {
      id: 'exp-3',
      company: 'HIMA IF — IDE LPKIA',
      role: 'Anggota Himpunan Mahasiswa Teknik Informatika',
      period: '2025-Sekarang',
      description:
        '- Aktif dalam program kerja dan kolaborasi organisasi mahasiswa Teknik Informatika.\n- Mengembangkan platform web internal himpunan seperti POKJA HIMA, Forum HMIF (TypeScript), dan Himtech (Laravel Blade).',
    },
    {
      id: 'exp-4',
      company: 'Panitia PKKMB — IDE LPKIA',
      role: 'Divisi Publikasi, Dekorasi & Dokumentasi (PDD)',
      period: '2026',
      description:
        '- Mengelola publikasi informasi, materi desain visual, serta dokumentasi selama rangkaian kegiatan PKKMB.',
    },
  ],
};
