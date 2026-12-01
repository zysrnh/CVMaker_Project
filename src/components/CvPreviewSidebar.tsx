import { Github, Globe, Home, Mail, Phone, User } from 'lucide-react';
import { CvData } from '../types/cv';

interface CvPreviewSidebarProps {
  data: CvData;
}

const SKILL_BAR_WIDTHS = ['90%', '88%', '90%', '85%', '80%', '85%', '92%'];

function SidebarDescription({ text }: { text: string }) {
  const lines = text
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);

  return (
    <div className="space-y-0.5 text-left text-[10.2px] leading-[1.48] text-slate-600">
      {lines.map((line, idx) => {
        const isBullet = line.startsWith('- ') || line.startsWith('• ');
        if (isBullet) {
          return (
            <div key={idx} className="flex items-start gap-1.5">
              <span className="mt-[5.5px] h-[3.5px] w-[3.5px] shrink-0 rounded-full bg-[#2C3542]" />
              <span>{line.slice(2)}</span>
            </div>
          );
        }
        return <p key={idx}>{line}</p>;
      })}
    </div>
  );
}

export function CvPreviewSidebar({ data }: CvPreviewSidebarProps) {
  const contactItems = [
    { icon: Home, value: data.address },
    { icon: Mail, value: data.email },
    { icon: Phone, value: data.phone },
    ...(data.github
      ? [{ icon: Github, value: data.github.replace(/^https?:\/\//, '') }]
      : []),
    ...(data.website
      ? [
          {
            icon: Globe,
            value: data.website.replace(/^https?:\/\//, '').replace(/\/$/, ''),
          },
        ]
      : []),
  ].filter((item) => Boolean(item.value));

  return (
    <div className="print-area cv-sans mx-auto grid min-h-[297mm] w-[210mm] grid-cols-[36%_1fr] overflow-hidden bg-white text-[#2C3542] shadow-md">
      {/* Left Dark Slate Sidebar */}
      <aside className="bg-[#2C3542] px-6 py-9 text-slate-100">
        {/* Circular Photo with Amber Ring */}
        <div className="mx-auto mb-8 flex h-[138px] w-[138px] items-center justify-center overflow-hidden rounded-full border-[4px] border-[#F0B429] bg-slate-200">
          {data.photoUrl ? (
            <img
              src={data.photoUrl}
              alt={data.fullName || 'Foto Profil'}
              className="h-full w-full object-cover"
            />
          ) : (
            <User className="h-14 w-14 text-slate-400" strokeWidth={1.5} />
          )}
        </div>

        {/* Contact */}
        <section className="mb-7">
          <h2 className="mb-3 text-[13.5px] font-extrabold tracking-wider text-white uppercase">
            Kontak
          </h2>
          <div className="space-y-2.5">
            {contactItems.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className="flex items-start gap-2.5">
                  <span className="flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-sm bg-[#F0B429] text-[#2C3542]">
                    <Icon className="h-3.5 w-3.5" strokeWidth={2.3} />
                  </span>
                  <span className="pt-0.5 text-[10.3px] leading-snug break-all text-slate-200">
                    {item.value}
                  </span>
                </div>
              );
            })}
          </div>
        </section>

        {/* Skills */}
        <section>
          <h2 className="mb-3 text-[13.5px] font-extrabold tracking-wider text-white uppercase">
            Keahlian
          </h2>
          <div className="space-y-2.5">
            {data.skills.map((skill, idx) => (
              <div key={idx}>
                <p className="mb-1 text-[10.5px] font-medium text-slate-200">
                  {skill}
                </p>
                <div className="h-[4px] w-full bg-white/90">
                  <div
                    className="h-full bg-[#F0B429]"
                    style={{
                      width: SKILL_BAR_WIDTHS[idx % SKILL_BAR_WIDTHS.length],
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
      </aside>

      {/* Right Main Content */}
      <div className="bg-white px-8 py-9">
        {/* Header */}
        <header className="mb-5">
          <h1 className="text-[26px] leading-[1.15] font-extrabold tracking-wide text-[#2C3542] uppercase">
            {data.fullName || 'NAMA LENGKAP'}
          </h1>
          <p className="mt-1 text-[12.5px] font-medium text-slate-500">
            {data.subtitle || 'Posisi / Bidang Keahlian'}
          </p>
        </header>

        {/* About Me */}
        <section className="mb-6">
          <h2 className="mb-1.5 text-[12.5px] font-extrabold tracking-wider text-[#2C3542] uppercase">
            Tentang Saya
          </h2>
          <p className="text-left text-[10.8px] leading-[1.58] whitespace-pre-line text-slate-600">
            {data.about}
          </p>
        </section>

        {/* Timeline Sections */}
        <div className="relative space-y-5 pl-6">
          <div
            className="absolute top-[6px] bottom-[8px] left-[3.5px] w-[1px] bg-slate-400"
            aria-hidden="true"
          />

          {/* Experience */}
          <section className="relative">
            <span
              className="absolute top-[4px] -left-6 h-[8px] w-[8px] rounded-full bg-[#2C3542]"
              aria-hidden="true"
            />
            <h2 className="mb-2.5 text-[12.5px] font-extrabold tracking-wider text-[#2C3542] uppercase">
              Pengalaman
            </h2>
            <div className="space-y-3">
              {data.experience.map((exp) => (
                <div
                  key={exp.id}
                  className="grid grid-cols-[88px_1fr] gap-3"
                >
                  <span className="text-[10.2px] font-medium text-slate-500">
                    {exp.period}
                  </span>
                  <div>
                    <h3 className="text-[11px] font-bold text-[#2C3542]">
                      {exp.role || exp.company}
                    </h3>
                    {exp.role && (
                      <p className="mb-1 text-[10.2px] font-semibold text-slate-500">
                        {exp.company}
                      </p>
                    )}
                    {exp.description && (
                      <SidebarDescription text={exp.description} />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Education */}
          <section className="relative">
            <span
              className="absolute top-[4px] -left-6 h-[8px] w-[8px] rounded-full bg-[#2C3542]"
              aria-hidden="true"
            />
            <h2 className="mb-2.5 text-[12.5px] font-extrabold tracking-wider text-[#2C3542] uppercase">
              Pendidikan
            </h2>
            <div className="space-y-2">
              {data.education.map((edu) => (
                <div
                  key={edu.id}
                  className="grid grid-cols-[88px_1fr] gap-3"
                >
                  <span className="text-[10.2px] font-medium text-slate-500">
                    {edu.period}
                  </span>
                  <div>
                    <h3 className="text-[11px] font-bold text-[#2C3542]">
                      {edu.institution}
                    </h3>
                    {edu.degree && (
                      <p className="text-[10.2px] text-slate-600">
                        {edu.degree}
                      </p>
                    )}
                    {edu.gpa && (
                      <p className="text-[10px] text-slate-500">
                        IPK : {edu.gpa}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Language */}
          <section className="relative">
            <span
              className="absolute top-[4px] -left-6 h-[8px] w-[8px] rounded-full bg-[#2C3542]"
              aria-hidden="true"
            />
            <h2 className="mb-2 text-[12.5px] font-extrabold tracking-wider text-[#2C3542] uppercase">
              Bahasa
            </h2>
            <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-[10.5px] text-slate-600">
              {data.languages.map((lang) => (
                <div key={lang.id} className="flex items-center gap-2">
                  <span className="h-[4px] w-[4px] shrink-0 rounded-full bg-[#2C3542]" />
                  <span>
                    {lang.name}
                    {lang.level ? ` (${lang.level})` : ''}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
