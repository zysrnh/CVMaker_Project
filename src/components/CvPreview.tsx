import { Github, Globe, Mail, MapPin, Phone, User } from 'lucide-react';
import { CvData } from '../types/cv';

interface CvPreviewProps {
  data: CvData;
}

function SectionTitle({ title }: { title: string }) {
  return (
    <div className="mb-3">
      <h2 className="cv-serif text-[19px] font-bold tracking-tight text-[#27395B]">
        {title}
      </h2>
      <div className="mt-1 h-[1.5px] w-full bg-[#7D8597]" />
    </div>
  );
}

function ExperienceDescription({ text }: { text: string }) {
  const lines = text
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);

  return (
    <div className="space-y-1 text-left text-[11.2px] leading-[1.55] text-[#2E3545]">
      {lines.map((line, idx) => {
        const isBullet = line.startsWith('- ') || line.startsWith('• ');
        if (isBullet) {
          return (
            <div key={idx} className="flex items-start gap-2">
              <span className="mt-[6.5px] h-[4px] w-[4px] shrink-0 rounded-full bg-[#27395B]" />
              <span>{line.slice(2)}</span>
            </div>
          );
        }
        return <p key={idx}>{line}</p>;
      })}
    </div>
  );
}

export function CvPreview({ data }: CvPreviewProps) {
  return (
    <div className="print-area cv-sans relative mx-auto min-h-[297mm] w-[210mm] overflow-hidden bg-[#F4F5FA] text-[#3B4252] shadow-md">
      {/* Top-right diagonal navy accent */}
      <svg
        className="pointer-events-none absolute top-0 right-0 h-[76px] w-[385px]"
        viewBox="0 0 385 76"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <polygon points="0,0 385,0 385,76" fill="#27395B" />
      </svg>

      {/* Bottom-left diagonal navy accent */}
      <svg
        className="pointer-events-none absolute bottom-0 left-0 h-[76px] w-[385px]"
        viewBox="0 0 385 76"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <polygon points="0,0 0,76 385,76" fill="#27395B" />
      </svg>

      <div className="relative z-10 px-[42px] pt-[46px] pb-[54px]">
        {/* Header: Photo + Name */}
        <header className="mb-8 flex items-center gap-9">
          {/* Circular photo with double-ring navy border */}
          <div className="flex h-[146px] w-[146px] shrink-0 items-center justify-center rounded-full border-[1.5px] border-[#27395B] p-[5px]">
            <div className="flex h-full w-full items-center justify-center overflow-hidden rounded-full border-[1.5px] border-[#27395B] bg-slate-200">
              {data.photoUrl ? (
                <img
                  src={data.photoUrl}
                  alt={data.fullName || 'Foto Profil'}
                  className="h-full w-full object-cover"
                />
              ) : (
                <User className="h-14 w-14 text-[#27395B]/45" strokeWidth={1.5} />
              )}
            </div>
          </div>

          {/* Name & Subtitle */}
          <div className="min-w-0 flex-1 pt-2">
            <h1 className="cv-serif text-[31px] leading-[1.14] font-bold tracking-[0.03em] text-[#27395B] uppercase break-words">
              {data.fullName || 'NAMA LENGKAP'}
            </h1>
            <div className="mt-3 mb-2.5 h-[1.5px] w-full bg-[#7D8597]" />
            <p className="text-[14.5px] font-medium text-[#4A5160]">
              {data.subtitle || 'Posisi / Bidang Keahlian'}
            </p>
          </div>
        </header>

        {/* Two-column body */}
        <div className="grid grid-cols-[38%_1fr] gap-9">
          {/* Left Column */}
          <div className="space-y-6">
            {/* Kontak */}
            <section>
              <SectionTitle title="Kontak" />
              <ul className="space-y-2.5 text-[11.5px] leading-snug text-[#3B4252]">
                <li className="flex items-center gap-2.5">
                  <span className="flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full bg-[#27395B] text-white">
                    <Mail className="h-3 w-3" strokeWidth={2.2} />
                  </span>
                  <span className="break-all">{data.email}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full bg-[#27395B] text-white">
                    <MapPin className="h-3 w-3" strokeWidth={2.2} />
                  </span>
                  <span>{data.address}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full bg-[#27395B] text-white">
                    <Phone className="h-3 w-3" strokeWidth={2.2} />
                  </span>
                  <span>{data.phone}</span>
                </li>
                {data.github && (
                  <li className="flex items-center gap-2.5">
                    <span className="flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full bg-[#27395B] text-white">
                      <Github className="h-3 w-3" strokeWidth={2.2} />
                    </span>
                    <span className="break-all">
                      {data.github.replace(/^https?:\/\//, '')}
                    </span>
                  </li>
                )}
                {data.website && (
                  <li className="flex items-center gap-2.5">
                    <span className="flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full bg-[#27395B] text-white">
                      <Globe className="h-3 w-3" strokeWidth={2.2} />
                    </span>
                    <span className="break-all">
                      {data.website.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                    </span>
                  </li>
                )}
              </ul>
            </section>

            {/* Tentang Saya */}
            <section>
              <SectionTitle title="Tentang Saya" />
              <p className="text-left text-[11.3px] leading-[1.6] whitespace-pre-line text-[#2E3545]">
                {data.about}
              </p>
            </section>

            {/* Keahlian */}
            <section>
              <SectionTitle title="Keahlian" />
              <ul className="space-y-1.5 text-[11.5px] leading-[1.55] text-[#3B4252]">
                {data.skills.map((skill, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="mt-[6px] h-[4px] w-[4px] shrink-0 rounded-full bg-[#27395B]" />
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Bahasa */}
            <section>
              <SectionTitle title="Bahasa" />
              <ul className="space-y-2 text-[11.5px] text-[#3B4252]">
                {data.languages.map((lang) => (
                  <li key={lang.id} className="flex items-center gap-2.5">
                    <span className="h-[6px] w-[6px] shrink-0 bg-[#27395B]" />
                    <span>
                      {lang.name}
                      {lang.level ? ` : ${lang.level}` : ''}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Pendidikan */}
            <section>
              <SectionTitle title="Pendidikan" />
              <div className="relative pl-5">
                {data.education.length > 0 && (
                  <div
                    className="absolute top-[6px] bottom-[6px] left-[3px] w-[1.5px] bg-[#8C93A4]"
                    aria-hidden="true"
                  />
                )}
                <div className="space-y-2.5">
                  {data.education.map((edu) => (
                    <div key={edu.id} className="relative">
                      <span
                        className="absolute top-[5px] -left-5 h-[7.5px] w-[7.5px] rounded-full bg-[#27395B]"
                        aria-hidden="true"
                      />
                      <div className="flex items-baseline justify-between gap-3">
                        <h3 className="text-[12.5px] font-bold text-[#27395B]">
                          {edu.institution}
                        </h3>
                        <span className="shrink-0 text-[12px] font-bold text-[#27395B]">
                          {edu.period}
                        </span>
                      </div>
                      {edu.degree && (
                        <p className="mt-0.5 text-[11.5px] text-[#3B4252]">
                          {edu.degree}
                        </p>
                      )}
                      {edu.gpa && (
                        <p className="text-[11.5px] text-[#3B4252]">
                          IPK : {edu.gpa}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Pengalaman */}
            <section>
              <SectionTitle title="Pengalaman" />
              <div className="relative pl-5">
                {data.experience.length > 0 && (
                  <div
                    className="absolute top-[6px] bottom-[6px] left-[3px] w-[1.5px] bg-[#8C93A4]"
                    aria-hidden="true"
                  />
                )}
                <div className="space-y-3.5">
                  {data.experience.map((exp) => (
                    <div key={exp.id} className="relative">
                      <span
                        className="absolute top-[5px] -left-5 h-[7.5px] w-[7.5px] rounded-full bg-[#27395B]"
                        aria-hidden="true"
                      />
                      <div className="flex items-baseline justify-between gap-3">
                        <h3 className="text-[12.5px] font-bold text-[#27395B]">
                          {exp.company}
                        </h3>
                        <span className="shrink-0 text-[12px] font-bold text-[#27395B]">
                          {exp.period}
                        </span>
                      </div>
                      {exp.role && (
                        <p className="mt-0.5 mb-1.5 text-[11.5px] font-semibold text-[#3B4252]">
                          {exp.role}
                        </p>
                      )}
                      {exp.description && (
                        <ExperienceDescription text={exp.description} />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
