import { CvData } from '../types/cv';

export const defaultCvData: CvData = {
  fullName: 'ZAKI YUSRON HASYIMMI',
  subtitle: 'Fullstack Web Developer',
  photoUrl: `${import.meta.env.BASE_URL}profile.jpg`,
  email: 'naooolaf@gmail.com',
  address:
    'Komplek Bumi Sari Indah Blok C39 RT 2 RW 17, Kel. Manggahang, Kec. Baleendah',
  phone: '083861669565',
  github: 'github.com/zysrnh',
  website: 'https://zysrnh.github.io/MiniPortofolio_UTS/',
  about:
    'Mahasiswa S1 Teknik Informatika (Semester 3) di Institut Digital Ekonomi LPKIA sekaligus Fullstack Web Developer yang berpengalaman membangun aplikasi web modern menggunakan Laravel/Blade, React, TypeScript, Inertia.js, dan Tailwind CSS. Terbiasa menangani proyek instansi pemerintahan, sistem event & registrasi, portal akademik, hingga aplikasi bisnis dengan fokus pada arsitektur yang rapi dan antarmuka yang fungsional.',
  skills: [
    'Laravel & PHP (Blade, REST API)',
    'React, TypeScript & Inertia.js',
    'Tailwind CSS & Responsive UI',
    'JavaScript (ES6+) & DOM',
    'Flutter / Dart (Mobile Companion)',
    'MySQL & Perancangan Database',
    'AI-Assisted & Agentic Development',
  ],
  languages: [
    { id: 'lang-1', name: 'Indonesia', level: 'Aktif' },
    { id: 'lang-2', name: 'Inggris', level: 'Menengah' },
  ],
  education: [
    {
      id: 'edu-1',
      institution: 'Institut Digital Ekonomi LPKIA',
      degree: 'S1 Teknik Informatika',
      gpa: '',
      period: '2025-Sekarang',
    },
    {
      id: 'edu-2',
      institution: 'SMKN 7 Baleendah',
      degree: 'Rekayasa Perangkat Lunak',
      gpa: '',
      period: '2022-2025',
    },
    {
      id: 'edu-3',
      institution: 'MTs Negeri 1 Bandung',
      degree: '',
      gpa: '',
      period: '2019-2022',
    },
    {
      id: 'edu-4',
      institution: "MI Mathla'ul Huda Baleendah",
      degree: '',
      gpa: '',
      period: '2013-2019',
    },
    {
      id: 'edu-5',
      institution: 'RA Al-Anijiyyah',
      degree: '',
      gpa: '',
      period: '2011-2013',
    },
  ],
  experience: [
    {
      id: 'exp-1',
      company: 'Cyberlabs',
      role: 'Freelance Fullstack Web Developer',
      period: '2025-Sekarang',
      description:
        'Mengembangkan berbagai sistem informasi instansi, event, dan klien bisnis menggunakan Laravel/Blade serta aplikasi scanner mobile (Flutter), antara lain Absensi Kadin, Asita Meeting & Mobile Scan, Hipmi Jabar, Tahura Hunt Venture, Nawasena CRM, Patenpakminko, Ikhlas Arsip, Smadiment, BNI & ISMI Registration, serta Mitsubishi.',
    },
    {
      id: 'exp-2',
      company: 'Proyek Independen & Instansi',
      role: 'Freelance Web Developer',
      period: '2025-Sekarang',
      description:
        'Merancang dan membangun aplikasi web fullstack secara mandiri, meliputi ekosistem portal akademik IAI Persis (Perpustakaan, MBKM, Pasca, Penerbitan, PMB, PIAUD, Dashboard e-SPMI, SIM Microteaching), CoreTax Simulator (React & Laravel), web portofolio (MiniPortofolio & NaooPortofolio), YScrapy, NaooLift, dan CV Maker.',
    },
    {
      id: 'exp-3',
      company: 'HIMA IF — IDE LPKIA',
      role: 'Anggota Himpunan Mahasiswa Teknik Informatika',
      period: '2025-Sekarang',
      description:
        'Berperan aktif dalam kegiatan organisasi kemahasiswaan serta mengembangkan sistem dan platform internal himpunan berbasis web, seperti POKJA HIMA, Forum HMIF (TypeScript), dan Himtech (Laravel Blade).',
    },
  ],
};
