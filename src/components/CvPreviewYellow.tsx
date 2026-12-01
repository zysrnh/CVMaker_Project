import {
  Code2,
  Database,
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

function SkillLogoIcon({ skill }: { skill: string }) {
  const lower = skill.toLowerCase();

  // Laravel SVG
  if (lower.includes('laravel') || lower.includes('php')) {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-[#FF2D20]" aria-hidden="true">
        <path d="M23.64 6.13 19.39 3.7a.73.73 0 0 0-.72 0l-4.25 2.43a.72.72 0 0 0-.36.63v4.52l-3.54 2.02V4.31a.72.72 0 0 0-.36-.63L5.91 1.25a.73.73 0 0 0-.72 0L.94 3.68a.72.72 0 0 0-.36.63v10.97c0 .26.14.5.36.63l8.5 4.86c.22.13.5.13.72 0l4.25-2.43 4.25 2.43c.22.13.5.13.72 0l4.26-2.43a.72.72 0 0 0 .36-.63V6.76a.72.72 0 0 0-.36-.63ZM5.55 2.7l2.82 1.61-2.82 1.61-2.82-1.61L5.55 2.7Zm-3.54 2.86 2.82 1.61v7.48l-2.82-1.61V5.56Zm7.08 13.4-6.36-3.64V13.7l3.54 2.02c.22.13.5.13.72 0l2.82-1.61v4.85h-.72Zm-2.1-6.11V7.17l2.82-1.61v5.68l-2.82 1.61Zm12.03-7.68 2.82 1.61-2.82 1.61-2.82-1.61 2.82-1.61Zm-3.54 2.86 2.82 1.61v4.06l-2.82-1.61V8.03Zm-.72 9.48-3.54 2.02v-4.06l3.54-2.02v4.06Zm7.8-1.61-2.82 1.61v-4.06l2.82-1.61v4.06Z" />
      </svg>
    );
  }

  // React SVG
  if (lower.includes('react')) {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
        <circle cx="12" cy="12" r="2.1" fill="#087EA4" />
        <g stroke="#087EA4" strokeWidth="1.2" fill="none">
          <ellipse cx="12" cy="12" rx="10" ry="4.1" />
          <ellipse cx="12" cy="12" rx="10" ry="4.1" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="4.1" transform="rotate(120 12 12)" />
        </g>
      </svg>
    );
  }

  // Tailwind CSS SVG
  if (lower.includes('tailwind')) {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-[#06B6D4]" aria-hidden="true">
        <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.12 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.15 14.47 6 12 6Zm-5 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.12 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.15 9.47 12 7 12Z" />
      </svg>
    );
  }

  // JavaScript SVG
  if (lower.includes('javascript') || lower.includes('js')) {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="2" fill="#F7DF1E" />
        <path
          d="M12.7 16.9c.3.5.7.9 1.5.9.7 0 1.2-.3 1.2-.8 0-.6-.4-.8-1.2-1.1l-.4-.2c-1.2-.5-2-1.2-2-2.6 0-1.3 1-2.3 2.5-2.3 1.1 0 1.9.4 2.4 1.4l-1.3.8c-.3-.5-.6-.7-1.1-.7-.5 0-.8.3-.8.7 0 .5.3.7 1.1 1l.4.2c1.4.6 2.2 1.2 2.2 2.7 0 1.5-1.2 2.4-2.8 2.4-1.6 0-2.6-.8-3.1-1.7l1.4-.7Zm-4.9.1c.2.4.5.7 1 .7.5 0 .8-.2.8-1v-5.7h1.6v5.8c0 1.7-1 2.5-2.4 2.5-1.3 0-2-.7-2.4-1.5l1.4-.8Z"
          fill="#1E1E1E"
        />
      </svg>
    );
  }

  // Flutter SVG
  if (lower.includes('flutter') || lower.includes('dart')) {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
        <path fill="#42A5F5" d="M14.3 2 4 12.3l3.2 3.2L20.6 2h-6.3Z" />
        <path fill="#42A5F5" d="M14.3 11.4 9 16.7l3.2 3.2 2.1-2.1 6.3-6.4h-6.3Z" />
        <path fill="#0D47A1" d="m12.2 19.9 2.1 2.1h6.3l-5.3-5.3-3.1 3.2Z" />
      </svg>
    );
  }

  // Database / MySQL
  if (lower.includes('mysql') || lower.includes('database') || lower.includes('sql')) {
    return <Database className="h-5 w-5 text-[#00758F]" strokeWidth={2} />;
  }

  // AI / Agentic
  if (lower.includes('ai') || lower.includes('agentic')) {
    return <Sparkles className="h-5 w-5 text-[#1E1E1E]" strokeWidth={2} />;
  }

  return <Code2 className="h-5 w-5 text-[#1E1E1E]" strokeWidth={2} />;
}

function YellowDescription({ text }: { text: string }) {
  const lines = text
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);

  return (
    <div className="space-y-0.5 text-left text-[9.3px] leading-[1.38] text-[#2D2A26]">
      {lines.map((line, idx) => {
        const isBullet = line.startsWith('- ') || line.startsWith('• ');
        if (isBullet) {
          return (
            <div key={idx} className="flex items-start gap-1.5">
              <span className="mt-[4.5px] h-[3px] w-[3px] shrink-0 rounded-full bg-[#2D2A26]" />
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
    <div className="print-area cv-sans relative mx-auto flex min-h-[297mm] w-[210mm] flex-col justify-between overflow-hidden bg-[#F3F2F0] px-8 pt-6 pb-5 text-[#2D2A26] shadow-md">
      {/* Top Yellow Banner — strictly behind Name & Subtitle */}
      <div
        className="pointer-events-none absolute top-[38px] right-8 left-0 h-[104px] bg-[#EFE13B]"
        aria-hidden="true"
      />

      {/* Top Header: Portrait Photo + Name & About */}
      <header className="relative z-10 mb-5 flex items-start gap-6">
        {/* Rectangular Portrait Photo */}
        <div className="ml-2 h-[208px] w-[180px] shrink-0 overflow-hidden bg-slate-200 shadow-sm">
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

        {/* Right: Name inside yellow band + About cleanly below */}
        <div className="min-w-0 flex-1 pt-5">
          <div className="mb-6 pr-4">
            <h1 className="text-[28px] leading-[1.06] font-black tracking-tight text-[#1E1E1E]">
              {data.fullName || 'NAMA LENGKAP'}
            </h1>
            <div className="mt-2 flex items-center gap-2 text-[11.5px] font-semibold text-[#2D2A26]">
              <span className="tracking-[0.2em] text-[#1E1E1E]">♦ ♦ ♦ ♦</span>
              <span>{data.subtitle || 'Posisi / Bidang Keahlian'}</span>
            </div>
          </div>

          <section className="pt-1">
            <h2 className="text-[12px] font-extrabold tracking-widest text-[#1E1E1E] uppercase">
              Tentang Saya
            </h2>
            <div className="mt-1 mb-2 h-[1px] w-full bg-[#2D2A26]" />
            <p className="text-left text-[10.2px] leading-[1.5] whitespace-pre-line text-[#44403C]">
              {data.about}
            </p>
          </section>
        </div>
      </header>

      {/* Middle Section: Dark Contact Box + Circular Brand Skill Logos */}
      <section className="relative z-10 mb-5 grid grid-cols-[44%_1fr] items-center gap-6">
        {/* Dark Charcoal Contact Box */}
        <div className="bg-[#2D2A26] px-5 py-3.5 text-white">
          <div className="divide-y divide-white/25 text-[9.8px]">
            <div className="flex items-center gap-3 pb-2">
              <Phone className="h-3.5 w-3.5 shrink-0 text-[#EFE13B]" />
              <span>{data.phone}</span>
            </div>
            <div className="flex items-center gap-3 py-2">
              <Mail className="h-3.5 w-3.5 shrink-0 text-[#EFE13B]" />
              <span className="break-all">{data.email}</span>
            </div>
            {(data.github || data.website) && (
              <div className="flex items-start gap-3 py-2">
                <Code2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#EFE13B]" />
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
            <div className="flex items-start gap-3 pt-2">
              <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#EFE13B]" />
              <span className="leading-snug">{data.address}</span>
            </div>
          </div>
        </div>

        {/* Circular Skill Badges with Real Brand SVGs */}
        <div className="grid grid-cols-3 gap-x-3 gap-y-3">
          {data.skills.slice(0, 6).map((skill, idx) => (
            <div key={idx} className="flex flex-col items-center text-center">
              <div className="mb-1.5 flex h-[42px] w-[42px] items-center justify-center rounded-full border-[1.5px] border-[#2D2A26] bg-white">
                <SkillLogoIcon skill={skill} />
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
          <h2 className="text-[12px] font-extrabold tracking-widest text-[#1E1E1E] uppercase">
            Pendidikan
          </h2>
          <div className="mt-1 mb-2.5 h-[1px] w-full bg-[#2D2A26]" />
          <div className="space-y-2.5">
            {data.education.map((edu) => (
              <div key={edu.id}>
                <h3 className="text-[9.8px] leading-snug font-bold text-[#1E1E1E] uppercase">
                  {edu.institution}
                </h3>
                <p className="text-[9.2px] text-[#57534E] italic">
                  {edu.period}
                </p>
                {edu.degree && (
                  <p className="text-[9.2px] text-[#2D2A26]">{edu.degree}</p>
                )}
                {edu.gpa && (
                  <p className="text-[9.2px] text-[#57534E]">IPK : {edu.gpa}</p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Column 2: Experience inside Yellow Block */}
        <div className="bg-[#EFE13B] px-4 pt-2.5 pb-3">
          <h2 className="text-[12px] font-extrabold tracking-widest text-[#1E1E1E] uppercase">
            Pengalaman
          </h2>
          <div className="mt-1 mb-2.5 h-[1px] w-full bg-[#2D2A26]" />
          <div className="space-y-2.5">
            {data.experience.map((exp) => (
              <div key={exp.id}>
                <h3 className="text-[9.8px] leading-snug font-bold text-[#1E1E1E] uppercase">
                  {exp.role || exp.company}
                </h3>
                <p className="mb-0.5 text-[9.2px] font-medium text-[#2D2A26] italic">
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
        <div className="space-y-2.5 pt-2">
          <div className="flex items-start gap-2.5 bg-[#E5E4E2] p-2.5">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center bg-[#EFE13B] text-[#1E1E1E]">
              <Languages className="h-4 w-4" />
            </span>
            <div>
              <h3 className="text-[9.8px] font-bold text-[#1E1E1E] italic">
                Bahasa
              </h3>
              <ul className="mt-0.5 space-y-0.5 text-[9.2px] text-[#44403C]">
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
              <h3 className="text-[9.8px] font-bold text-[#1E1E1E] italic">
                Fullstack Web
              </h3>
              <p className="mt-0.5 text-[9.2px] leading-snug text-[#44403C]">
                Laravel, Blade, React, TypeScript, Inertia.js, Tailwind CSS, &amp; MySQL.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-2.5 bg-[#E5E4E2] p-2.5">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center bg-[#EFE13B] text-[#1E1E1E]">
              <Smartphone className="h-4 w-4" />
            </span>
            <div>
              <h3 className="text-[9.8px] font-bold text-[#1E1E1E] italic">
                Mobile App
              </h3>
              <p className="mt-0.5 text-[9.2px] leading-snug text-[#44403C]">
                Flutter &amp; Dart untuk aplikasi scanner &amp; pendamping mobile.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-2.5 bg-[#E5E4E2] p-2.5">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center bg-[#EFE13B] text-[#1E1E1E]">
              <Sparkles className="h-4 w-4" />
            </span>
            <div>
              <h3 className="text-[9.8px] font-bold text-[#1E1E1E] italic">
                Agentic AI
              </h3>
              <p className="mt-0.5 text-[9.2px] leading-snug text-[#44403C]">
                AI-Assisted &amp; Agentic Development workflow modern.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
