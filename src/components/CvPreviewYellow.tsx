import {
  Code2,
  Globe,
  Languages,
  Mail,
  MapPin,
  Phone,
  Smartphone,
  Sparkles,
  User,
} from 'lucide-react';
import { CvData } from '../types/cv';

interface CvPreviewYellowProps {
  data: CvData;
}

function getSkillBadge(skill: string): string {
  const lower = skill.toLowerCase();
  if (lower.includes('laravel') || lower.includes('php')) return 'Lv';
  if (lower.includes('react')) return 'Rc';
  if (lower.includes('tailwind')) return 'Tw';
  if (lower.includes('javascript') || lower.includes('js')) return 'JS';
  if (lower.includes('flutter') || lower.includes('dart')) return 'Fl';
  if (lower.includes('mysql') || lower.includes('database')) return 'DB';
  if (lower.includes('ai') || lower.includes('agentic')) return 'AI';
  const clean = skill.replace(/[^a-zA-Z0-9]/g, '');
  return clean.slice(0, 2).toUpperCase() || 'SK';
}

function YellowDescription({ text }: { text: string }) {
  const lines = text
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);

  return (
    <div className="space-y-0.5 text-left text-[9.5px] leading-[1.42] text-[#2D2A26]">
      {lines.map((line, idx) => {
        const isBullet = line.startsWith('- ') || line.startsWith('• ');
        if (isBullet) {
          return (
            <div key={idx} className="flex items-start gap-1.5">
              <span className="mt-[5px] h-[3px] w-[3px] shrink-0 rounded-full bg-[#2D2A26]" />
              <span>{line.slice(2)}</span>
            </div>
          );
        }
        return <p key={idx}>{line}</p>;
      })}
    </div>
  );
}

export function CvPreviewYellow({ data }: CvPreviewYellowProps) {
  return (
    <div className="print-area cv-sans relative mx-auto flex min-h-[297mm] w-[210mm] flex-col justify-between overflow-hidden bg-[#F3F2F0] px-8 pt-8 pb-6 text-[#2D2A26] shadow-md">
      {/* Top Yellow Banner */}
      <div
        className="pointer-events-none absolute top-[54px] right-8 left-0 h-[136px] bg-[#EFE13B]"
        aria-hidden="true"
      />

      {/* Top Header: Portrait Photo + Name & About */}
      <header className="relative z-10 mb-6 flex items-start gap-6">
        {/* Rectangular Portrait Photo */}
        <div className="ml-2 h-[222px] w-[192px] shrink-0 overflow-hidden bg-slate-200 shadow-sm">
          {data.photoUrl ? (
            <img
              src={data.photoUrl}
              alt={data.fullName || 'Foto Profil'}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-slate-300">
              <User className="h-16 w-16 text-slate-500" strokeWidth={1.5} />
            </div>
          )}
        </div>

        {/* Right: Name inside yellow band + About below */}
        <div className="min-w-0 flex-1 pt-7">
          <div className="mb-7 pr-4">
            <h1 className="text-[30px] leading-[1.06] font-black tracking-tight text-[#1E1E1E]">
              {data.fullName || 'NAMA LENGKAP'}
            </h1>
            <div className="mt-2.5 flex items-center gap-2 text-[12px] font-semibold text-[#2D2A26]">
              <span className="tracking-[0.2em] text-[#1E1E1E]">♦ ♦ ♦ ♦</span>
              <span>{data.subtitle || 'Posisi / Bidang Keahlian'}</span>
            </div>
          </div>

          <section>
            <h2 className="text-[12.5px] font-extrabold tracking-widest text-[#1E1E1E] uppercase">
              Tentang Saya
            </h2>
            <div className="mt-1.5 mb-2.5 h-[1px] w-full bg-[#2D2A26]" />
            <p className="text-left text-[10.5px] leading-[1.52] whitespace-pre-line text-[#44403C]">
              {data.about}
            </p>
          </section>
        </div>
      </header>

      {/* Middle Section: Dark Contact Box + Circular Skills */}
      <section className="relative z-10 mb-6 grid grid-cols-[44%_1fr] items-center gap-6">
        {/* Dark Charcoal Contact Box */}
        <div className="bg-[#2D2A26] px-5 py-4 text-white">
          <div className="divide-y divide-white/25 text-[10px]">
            <div className="flex items-center gap-3 pb-2.5">
              <Phone className="h-3.5 w-3.5 shrink-0 text-[#EFE13B]" />
              <span>{data.phone}</span>
            </div>
            <div className="flex items-center gap-3 py-2.5">
              <Mail className="h-3.5 w-3.5 shrink-0 text-[#EFE13B]" />
              <span className="break-all">{data.email}</span>
            </div>
            {(data.github || data.website) && (
              <div className="flex items-start gap-3 py-2.5">
                <Globe className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#EFE13B]" />
                <div className="space-y-0.5 break-all">
                  {data.github && (
                    <p>{data.github.replace(/^https?:\/\//, '')}</p>
                  )}
                  {data.website && (
                    <p>
                      {data.website
                        .replace(/^https?:\/\//, '')
                        .replace(/\/$/, '')}
                    </p>
                  )}
                </div>
              </div>
            )}
            <div className="flex items-start gap-3 pt-2.5">
              <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#EFE13B]" />
              <span className="leading-snug">{data.address}</span>
            </div>
          </div>
        </div>

        {/* Circular Skill Badges */}
        <div className="grid grid-cols-3 gap-x-3 gap-y-3.5">
          {data.skills.slice(0, 6).map((skill, idx) => (
            <div key={idx} className="flex flex-col items-center text-center">
              <div className="mb-1.5 flex h-[42px] w-[42px] items-center justify-center rounded-full border-[1.5px] border-[#2D2A26] bg-white text-[12px] font-extrabold text-[#1E1E1E]">
                {getSkillBadge(skill)}
              </div>
              <span className="text-[9.5px] leading-tight font-medium text-[#2D2A26]">
                {skill}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom 3-Column Section */}
      <section className="relative z-10 grid flex-1 grid-cols-[26%_46%_1fr] gap-4">
        {/* Column 1: Education */}
        <div className="pt-2">
          <h2 className="text-[12.5px] font-extrabold tracking-widest text-[#1E1E1E] uppercase">
            Pendidikan
          </h2>
          <div className="mt-1.5 mb-3 h-[1px] w-full bg-[#2D2A26]" />
          <div className="space-y-2.5">
            {data.education.map((edu) => (
              <div key={edu.id}>
                <h3 className="text-[10px] leading-snug font-bold text-[#1E1E1E] uppercase">
                  {edu.institution}
                </h3>
                <p className="text-[9.5px] text-[#57534E] italic">
                  {edu.period}
                </p>
                {edu.degree && (
                  <p className="text-[9.5px] text-[#2D2A26]">{edu.degree}</p>
                )}
                {edu.gpa && (
                  <p className="text-[9.5px] text-[#57534E]">IPK : {edu.gpa}</p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Column 2: Experience inside Yellow Block */}
        <div className="bg-[#EFE13B] px-4 pt-3 pb-4">
          <h2 className="text-[12.5px] font-extrabold tracking-widest text-[#1E1E1E] uppercase">
            Pengalaman
          </h2>
          <div className="mt-1.5 mb-3 h-[1px] w-full bg-[#2D2A26]" />
          <div className="space-y-3">
            {data.experience.map((exp) => (
              <div key={exp.id}>
                <h3 className="text-[10px] leading-snug font-bold text-[#1E1E1E] uppercase">
                  {exp.role || exp.company}
                </h3>
                <p className="mb-1 text-[9.5px] font-medium text-[#2D2A26] italic">
                  {exp.company} • {exp.period}
                </p>
                {exp.description && (
                  <YellowDescription text={exp.description} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Column 3: Feature & Language Cards */}
        <div className="space-y-3 pt-2">
          <div className="flex items-start gap-2.5 bg-[#E5E4E2] p-2.5">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center bg-[#EFE13B] text-[#1E1E1E]">
              <Languages className="h-4 w-4" />
            </span>
            <div>
              <h3 className="text-[10px] font-bold text-[#1E1E1E] italic">
                Bahasa
              </h3>
              <ul className="mt-0.5 space-y-0.5 text-[9.5px] text-[#44403C]">
                {data.languages.map((lang) => (
                  <li key={lang.id}>
                    {lang.name}
                    {lang.level ? `: ${lang.level}` : ''}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex items-start gap-2.5 bg-[#E5E4E2] p-2.5">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center bg-[#EFE13B] text-[#1E1E1E]">
              <Code2 className="h-4 w-4" />
            </span>
            <div>
              <h3 className="text-[10px] font-bold text-[#1E1E1E] italic">
                Fullstack Web
              </h3>
              <p className="mt-0.5 text-[9.5px] leading-snug text-[#44403C]">
                Laravel, Blade, React, TypeScript, Inertia.js, Tailwind CSS, &amp; MySQL.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-2.5 bg-[#E5E4E2] p-2.5">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center bg-[#EFE13B] text-[#1E1E1E]">
              <Smartphone className="h-4 w-4" />
            </span>
            <div>
              <h3 className="text-[10px] font-bold text-[#1E1E1E] italic">
                Mobile App
              </h3>
              <p className="mt-0.5 text-[9.5px] leading-snug text-[#44403C]">
                Flutter &amp; Dart untuk aplikasi scanner &amp; pendamping mobile.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-2.5 bg-[#E5E4E2] p-2.5">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center bg-[#EFE13B] text-[#1E1E1E]">
              <Sparkles className="h-4 w-4" />
            </span>
            <div>
              <h3 className="text-[10px] font-bold text-[#1E1E1E] italic">
                Agentic AI
              </h3>
              <p className="mt-0.5 text-[9.5px] leading-snug text-[#44403C]">
                AI-Assisted &amp; Agentic Development workflow modern.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
