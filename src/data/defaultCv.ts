import { CvData } from '../types/cv';

export const defaultCvData: CvData = {
  fullName: 'ZAKI YUSRON HASYIMMI',
  subtitle: 'Fullstack Web Developer',
  photoUrl: `${import.meta.env.BASE_URL}profile.jpg`,
  email: 'naooolaf@gmail.com',
  address:
    'Komplek Bumi Sari Indah Blok C39 RT 2 RW 17, Kel. Manggahang, Kec. Baleendah',
  phone: '083861669565',
  about:
    'Fullstack Web Developer yang berpengalaman dalam membangun aplikasi web modern menggunakan Laravel/Blade, React, TypeScript, Inertia.js, dan Tailwind CSS. Terbiasa mengerjakan sistem informasi pemerintahan, portal akademik, serta aplikasi bisnis dengan fokus pada kejelasan arsitektur, keamanan data, dan antarmuka yang fungsional.',
  skills: [
    'Laravel & PHP (Blade, REST API)',
    'React, TypeScript & Inertia.js',
    'Tailwind CSS & Responsive UI',
    'JavaScript (ES6+) & DOM',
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
  ],
  experience: [
    {
      id: 'exp-1',
      company: 'Cyberlabs',
      role: 'Freelance Fullstack Web Developer',
      period: '2025-Sekarang',
      description:
        'Mengembangkan dan memelihara berbagai sistem informasi berbasis web untuk kebutuhan instansi pemerintahan dan klien bisnis (seperti SIKTN, Patenpakminko, dan Asita Meeting) menggunakan Laravel, Blade, dan integrasi database relasional.',
    },
    {
      id: 'exp-2',
      company: 'Proyek Independen & Instansi',
      role: 'Freelance Web Developer',
      period: '2025-Sekarang',
      description:
        'Merancang dan membangun aplikasi web fullstack secara mandiri, meliputi sistem Absensi Kadin 2026 (Laravel & scanner), portal akademik serta CBT IAI Persis (Perpustakaan, MBKM, IAT), dan simulasi aplikasi pajak CoreTax Simulator berbasis React & Laravel.',
    },
    {
      id: 'exp-3',
      company: 'HIMA IF — IDE LPKIA',
      role: 'Anggota Himpunan Mahasiswa Teknik Informatika',
      period: '2025-Sekarang',
      description:
        'Berperan aktif dalam kegiatan organisasi kemahasiswaan program studi Teknik Informatika serta berkontribusi dalam pengembangan website dan kebutuhan teknis internal himpunan.',
    },
  ],
};
