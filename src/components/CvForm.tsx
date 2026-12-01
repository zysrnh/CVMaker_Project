import { ChangeEvent, useState } from 'react';
import { Plus, Trash2, Upload, X } from 'lucide-react';
import {
  CvData,
  EducationItem,
  ExperienceItem,
  LanguageItem,
} from '../types/cv';
import { PhotoCropModal } from './PhotoCropModal';

interface CvFormProps {
  data: CvData;
  onChange: (next: CvData) => void;
}

const inputClass =
  'w-full rounded border border-slate-300 bg-white px-2.5 py-1.5 text-sm text-slate-800 focus:border-[#27395B] focus:outline-none';
const labelClass = 'mb-1 block text-xs font-semibold text-slate-600';

export function CvForm({ data, onChange }: CvFormProps) {
  const [cropSource, setCropSource] = useState<string | null>(null);

  const updateField = <K extends keyof CvData>(key: K, value: CvData[K]) => {
    onChange({ ...data, [key]: value });
  };

  const handlePhotoUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setCropSource(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const updateSkill = (index: number, value: string) => {
    const next = [...data.skills];
    next[index] = value;
    updateField('skills', next);
  };

  const addSkill = () => {
    updateField('skills', [...data.skills, '']);
  };

  const removeSkill = (index: number) => {
    updateField(
      'skills',
      data.skills.filter((_, i) => i !== index),
    );
  };

  const updateLanguage = (
    id: string,
    field: keyof LanguageItem,
    value: string,
  ) => {
    updateField(
      'languages',
      data.languages.map((item) =>
        item.id === id ? { ...item, [field]: value } : item,
      ),
    );
  };

  const addLanguage = () => {
    updateField('languages', [
      ...data.languages,
      { id: `lang-${Date.now()}`, name: '', level: '' },
    ]);
  };

  const removeLanguage = (id: string) => {
    updateField(
      'languages',
      data.languages.filter((item) => item.id !== id),
    );
  };

  const updateEducation = (
    id: string,
    field: keyof EducationItem,
    value: string,
  ) => {
    updateField(
      'education',
      data.education.map((item) =>
        item.id === id ? { ...item, [field]: value } : item,
      ),
    );
  };

  const addEducation = () => {
    updateField('education', [
      ...data.education,
      {
        id: `edu-${Date.now()}`,
        institution: '',
        degree: '',
        gpa: '',
        period: '',
      },
    ]);
  };

  const removeEducation = (id: string) => {
    updateField(
      'education',
      data.education.filter((item) => item.id !== id),
    );
  };

  const updateExperience = (
    id: string,
    field: keyof ExperienceItem,
    value: string,
  ) => {
    updateField(
      'experience',
      data.experience.map((item) =>
        item.id === id ? { ...item, [field]: value } : item,
      ),
    );
  };

  const addExperience = () => {
    updateField('experience', [
      ...data.experience,
      {
        id: `exp-${Date.now()}`,
        company: '',
        role: '',
        period: '',
        description: '',
      },
    ]);
  };

  const removeExperience = (id: string) => {
    updateField(
      'experience',
      data.experience.filter((item) => item.id !== id),
    );
  };

  return (
    <>
      {cropSource && (
        <PhotoCropModal
          imageSrc={cropSource}
          onCancel={() => setCropSource(null)}
          onConfirm={(croppedDataUrl) => {
            updateField('photoUrl', croppedDataUrl);
            setCropSource(null);
          }}
        />
      )}
      <div className="space-y-6">
      {/* Profil */}
      <section className="rounded border border-slate-200 bg-white p-4">
        <h3 className="mb-3 border-b border-slate-200 pb-2 text-sm font-bold text-[#27395B]">
          Profil &amp; Foto
        </h3>
        <div className="space-y-3">
          <div>
            <span className={labelClass}>Foto Profil</span>
            <div className="flex items-center gap-2">
              <label className="inline-flex cursor-pointer items-center gap-1.5 rounded border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100">
                <Upload className="h-3.5 w-3.5" />
                Upload Foto
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  className="hidden"
                />
              </label>
              {data.photoUrl && (
                <button
                  type="button"
                  onClick={() => updateField('photoUrl', '')}
                  className="inline-flex items-center gap-1 rounded border border-red-200 bg-red-50 px-2.5 py-1.5 text-xs font-medium text-red-700 hover:bg-red-100"
                >
                  <X className="h-3.5 w-3.5" />
                  Hapus
                </button>
              )}
            </div>
          </div>

          <div>
            <label className={labelClass}>Nama Lengkap</label>
            <input
              type="text"
              value={data.fullName}
              onChange={(e) => updateField('fullName', e.target.value)}
              className={inputClass}
              placeholder="NAMA LENGKAP"
            />
          </div>

          <div>
            <label className={labelClass}>Posisi / Bidang</label>
            <input
              type="text"
              value={data.subtitle}
              onChange={(e) => updateField('subtitle', e.target.value)}
              className={inputClass}
              placeholder="Contoh: Manajemen Bisnis"
            />
          </div>
        </div>
      </section>

      {/* Kontak */}
      <section className="rounded border border-slate-200 bg-white p-4">
        <h3 className="mb-3 border-b border-slate-200 pb-2 text-sm font-bold text-[#27395B]">
          Kontak
        </h3>
        <div className="space-y-3">
          <div>
            <label className={labelClass}>Email</label>
            <input
              type="email"
              value={data.email}
              onChange={(e) => updateField('email', e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Alamat</label>
            <input
              type="text"
              value={data.address}
              onChange={(e) => updateField('address', e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>No. Telepon / WhatsApp</label>
            <input
              type="text"
              value={data.phone}
              onChange={(e) => updateField('phone', e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>GitHub</label>
            <input
              type="text"
              value={data.github}
              onChange={(e) => updateField('github', e.target.value)}
              className={inputClass}
              placeholder="github.com/username"
            />
          </div>
          <div>
            <label className={labelClass}>Website / Portofolio</label>
            <input
              type="text"
              value={data.website}
              onChange={(e) => updateField('website', e.target.value)}
              className={inputClass}
              placeholder="https://..."
            />
          </div>
        </div>
      </section>

      {/* Tentang Saya */}
      <section className="rounded border border-slate-200 bg-white p-4">
        <h3 className="mb-3 border-b border-slate-200 pb-2 text-sm font-bold text-[#27395B]">
          Tentang Saya
        </h3>
        <textarea
          rows={4}
          value={data.about}
          onChange={(e) => updateField('about', e.target.value)}
          className={inputClass}
        />
      </section>

      {/* Keahlian */}
      <section className="rounded border border-slate-200 bg-white p-4">
        <div className="mb-3 flex items-center justify-between border-b border-slate-200 pb-2">
          <h3 className="text-sm font-bold text-[#27395B]">Keahlian</h3>
          <button
            type="button"
            onClick={addSkill}
            className="inline-flex items-center gap-1 rounded bg-[#27395B] px-2 py-1 text-xs font-medium text-white hover:bg-[#1e2d48]"
          >
            <Plus className="h-3.5 w-3.5" />
            Tambah
          </button>
        </div>
        <div className="space-y-2">
          {data.skills.map((skill, idx) => (
            <div key={idx} className="flex items-center gap-2">
              <input
                type="text"
                value={skill}
                onChange={(e) => updateSkill(idx, e.target.value)}
                className={inputClass}
                placeholder="Nama keahlian"
              />
              <button
                type="button"
                onClick={() => removeSkill(idx)}
                className="rounded border border-slate-200 p-1.5 text-slate-500 hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                title="Hapus"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Bahasa */}
      <section className="rounded border border-slate-200 bg-white p-4">
        <div className="mb-3 flex items-center justify-between border-b border-slate-200 pb-2">
          <h3 className="text-sm font-bold text-[#27395B]">Bahasa</h3>
          <button
            type="button"
            onClick={addLanguage}
            className="inline-flex items-center gap-1 rounded bg-[#27395B] px-2 py-1 text-xs font-medium text-white hover:bg-[#1e2d48]"
          >
            <Plus className="h-3.5 w-3.5" />
            Tambah
          </button>
        </div>
        <div className="space-y-2">
          {data.languages.map((lang) => (
            <div key={lang.id} className="flex items-center gap-2">
              <input
                type="text"
                value={lang.name}
                onChange={(e) => updateLanguage(lang.id, 'name', e.target.value)}
                className={inputClass}
                placeholder="Bahasa"
              />
              <input
                type="text"
                value={lang.level}
                onChange={(e) => updateLanguage(lang.id, 'level', e.target.value)}
                className={inputClass}
                placeholder="Tingkat (Aktif/Pasif)"
              />
              <button
                type="button"
                onClick={() => removeLanguage(lang.id)}
                className="rounded border border-slate-200 p-1.5 text-slate-500 hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                title="Hapus"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Pendidikan */}
      <section className="rounded border border-slate-200 bg-white p-4">
        <div className="mb-3 flex items-center justify-between border-b border-slate-200 pb-2">
          <h3 className="text-sm font-bold text-[#27395B]">Pendidikan</h3>
          <button
            type="button"
            onClick={addEducation}
            className="inline-flex items-center gap-1 rounded bg-[#27395B] px-2 py-1 text-xs font-medium text-white hover:bg-[#1e2d48]"
          >
            <Plus className="h-3.5 w-3.5" />
            Tambah
          </button>
        </div>
        <div className="space-y-4">
          {data.education.map((edu) => (
            <div
              key={edu.id}
              className="space-y-2 rounded border border-slate-200 bg-slate-50 p-3"
            >
              <div className="flex items-center justify-between gap-2">
                <input
                  type="text"
                  value={edu.institution}
                  onChange={(e) =>
                    updateEducation(edu.id, 'institution', e.target.value)
                  }
                  className={inputClass}
                  placeholder="Nama Institusi"
                />
                <button
                  type="button"
                  onClick={() => removeEducation(edu.id)}
                  className="rounded border border-slate-200 bg-white p-1.5 text-slate-500 hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                  title="Hapus"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  value={edu.degree}
                  onChange={(e) =>
                    updateEducation(edu.id, 'degree', e.target.value)
                  }
                  className={inputClass}
                  placeholder="Gelar / Jurusan"
                />
                <input
                  type="text"
                  value={edu.period}
                  onChange={(e) =>
                    updateEducation(edu.id, 'period', e.target.value)
                  }
                  className={inputClass}
                  placeholder="Tahun (2020-2024)"
                />
              </div>
              <input
                type="text"
                value={edu.gpa}
                onChange={(e) => updateEducation(edu.id, 'gpa', e.target.value)}
                className={inputClass}
                placeholder="IPK (opsional, kosongkan jika tidak perlu)"
              />
            </div>
          ))}
        </div>
      </section>

      {/* Pengalaman */}
      <section className="rounded border border-slate-200 bg-white p-4">
        <div className="mb-3 flex items-center justify-between border-b border-slate-200 pb-2">
          <h3 className="text-sm font-bold text-[#27395B]">Pengalaman</h3>
          <button
            type="button"
            onClick={addExperience}
            className="inline-flex items-center gap-1 rounded bg-[#27395B] px-2 py-1 text-xs font-medium text-white hover:bg-[#1e2d48]"
          >
            <Plus className="h-3.5 w-3.5" />
            Tambah
          </button>
        </div>
        <div className="space-y-4">
          {data.experience.map((exp) => (
            <div
              key={exp.id}
              className="space-y-2 rounded border border-slate-200 bg-slate-50 p-3"
            >
              <div className="flex items-center justify-between gap-2">
                <input
                  type="text"
                  value={exp.company}
                  onChange={(e) =>
                    updateExperience(exp.id, 'company', e.target.value)
                  }
                  className={inputClass}
                  placeholder="Nama Perusahaan / Organisasi"
                />
                <button
                  type="button"
                  onClick={() => removeExperience(exp.id)}
                  className="rounded border border-slate-200 bg-white p-1.5 text-slate-500 hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                  title="Hapus"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  value={exp.role}
                  onChange={(e) =>
                    updateExperience(exp.id, 'role', e.target.value)
                  }
                  className={inputClass}
                  placeholder="Posisi / Jabatan"
                />
                <input
                  type="text"
                  value={exp.period}
                  onChange={(e) =>
                    updateExperience(exp.id, 'period', e.target.value)
                  }
                  className={inputClass}
                  placeholder="Tahun / Periode"
                />
              </div>
              <textarea
                rows={3}
                value={exp.description}
                onChange={(e) =>
                  updateExperience(exp.id, 'description', e.target.value)
                }
                className={inputClass}
                placeholder="Deskripsi pekerjaan & pencapaian"
              />
            </div>
          ))}
        </div>
      </section>
      </div>
    </>
  );
}
