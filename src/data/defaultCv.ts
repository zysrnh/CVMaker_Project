import { CvData } from '../types/cv';

export const defaultCvData: CvData = {
  fullName: 'NAMA LENGKAP ANDA',
  subtitle: 'Posisi / Bidang Keahlian',
  photoUrl: '',
  email: 'email@anda.com',
  address: 'Kota, Provinsi',
  phone: '+62 812-3456-7890',
  about:
    'Tuliskan ringkasan singkat tentang latar belakang, pengalaman utama, dan tujuan karier Anda di sini. Buat padat, jelas, dan relevan dengan posisi yang dilamar.',
  skills: [
    'Keahlian Utama 1',
    'Keahlian Utama 2',
    'Keahlian Utama 3',
    'Keahlian Utama 4',
  ],
  languages: [
    { id: 'lang-1', name: 'Indonesia', level: 'Aktif' },
    { id: 'lang-2', name: 'Inggris', level: 'Menengah' },
  ],
  education: [
    {
      id: 'edu-1',
      institution: 'Nama Universitas / Sekolah',
      degree: 'S1 Jurusan Anda',
      gpa: '3.75',
      period: '2020-2024',
    },
  ],
  experience: [
    {
      id: 'exp-1',
      company: 'Nama Perusahaan',
      role: 'Posisi / Jabatan',
      period: '2024',
      description:
        'Jelaskan tanggung jawab utama, proyek yang dikerjakan, dan pencapaian terukur Anda selama bekerja di posisi ini.',
    },
  ],
};
