import { User } from 'lucide-react';
import { CvData } from '../types/cv';

interface CvPreviewModernProps {
  data: CvData;
}

function ModernSectionTitle({ title }: { title: string }) {
  return (
    <div className="mb-2.5 flex items-center gap-3">
      <h2 className="shrink-0 text-[12px] font-extrabold tracking-[0.14em] text-[#111111] uppercase">
        {title}
      </h2>
      <div className="h-[1px] flex-1 bg-[#111111]" />
    </div>
  );
}

function ModernDescription({ text }: { text: string }) {
  const lines = text
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);

  return (
    <div className="space-y-1 text-left text-[10.5px] leading-[1.52] text-[#333333]">
      {lines.map((line, idx) => {
        const isBullet = line.startsWith('- ') || line.startsWith('• ');
        if (isBullet) {
          return (
            <div key={idx} className="flex items-start gap-2">
              <span className="mt-[6px] h-[3.5px] w-[3.5px] shrink-0 rounded-full bg-[#111111]" />
              <span>{line.slice(2)}</span>
            </div>
          );
        }
        return <p key={idx}>{line}</p>;
      })}
    </div>
  );
}

const SKILL_BAR_WIDTHS = ['90%', '88%', '90%', '85%', '80%', '85%', '92%'];

export function CvPreviewModern({ data }: CvPreviewModernProps) {
  return (
    <div className="print-area cv-sans relative mx-auto flex min-h-[297mm] w-[210mm] flex-col justify-between overflow-hidden bg-[#F4F4F4] px-[38px] pt-[36px] pb-[28px] text-[#222222] shadow-md">
      {/* Main 2-column layout */}
      <div className="grid flex-1 grid-cols-[33%_1fr]">
        {/* Left Column */}
        <div className="relative pr-6">
          {/* Top black ribbon */}
          <div
            className="absolute -top-[36px] left-1/2 z-20 h-[44px] w-[22px] -translate-x-[calc(50%+12px)] bg-[#111111]"
            aria-hidden="true"
          />

          {/* Framed Photo */}
          <div className="relative z-10 mx-auto mt-2 mb-7 h-[132px] w-[132px] border-[1.5px] border-[#111111] bg-white p-[5px]">
            <div className="flex h-full w-full items-center justify-center overflow-hidden bg-slate-200">
              {data.photoUrl ? (
                <img
                  src={data.photoUrl}
                  alt={data.fullName || 'Foto Profil'}
                  className="h-full w-full object-cover"
                />
              ) : (
                <User className="h-12 w-12 text-slate-400" strokeWidth={1.5} />
              )}
            </div>
          </div>

          <div className="space-y-6">
            {/* Tentang Saya */}
            <section>
              <ModernSectionTitle title="Tentang Saya" />
              <p className="text-left text-[10.5px] leading-[1.58] whitespace-pre-line text-[#333333]">
                {data.about}
              </p>
            </section>

            {/* Bahasa */}
            <section>
              <ModernSectionTitle title="Bahasa" />
              <ul className="space-y-1.5 text-[10.5px] text-[#333333]">
                {data.languages.map((lang) => (
                  <li key={lang.id} className="flex items-center justify-between">
                    <span className="font-semibold text-[#111111]">
                      {lang.name}
                    </span>
                    {lang.level && <span>{lang.level}</span>}
                  </li>
                ))}
              </ul>
            </section>

            {/* Keahlian */}
            <section>
              <ModernSectionTitle title="Keahlian" />
              <div className="space-y-2.5">
                {data.skills.map((skill, idx) => (
                  <div key={idx}>
                    <p className="mb-1 text-[10.5px] font-medium text-[#222222]">
                      {skill}
                    </p>
                    <div className="h-[4px] w-full bg-[#DCDCDC]">
                      <div
                        className="h-full bg-[#111111]"
                        style={{
                          width:
                            SKILL_BAR_WIDTHS[idx % SKILL_BAR_WIDTHS.length],
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>

        {/* Right Column with full-height vertical divider */}
        <div className="border-l border-[#111111] pl-7">
          {/* Header Name & Subtitle */}
          <header className="mb-6">
            <h1 className="text-[31px] leading-[1.12] font-extrabold tracking-tight text-[#111111]">
              {data.fullName || 'NAMA LENGKAP'}
            </h1>
            <p className="mt-2 text-[13.5px] font-medium text-[#444444]">
              {data.subtitle || 'Posisi / Bidang Keahlian'}
            </p>
            <div className="mt-3.5 h-[1.5px] w-full bg-[#111111]" />
          </header>

          <div className="space-y-6">
            {/* Pendidikan */}
            <section>
              <ModernSectionTitle title="Pendidikan" />
              <div className="space-y-2.5">
                {data.education.map((edu) => (
                  <div key={edu.id}>
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="text-[11px] font-bold tracking-wide text-[#111111] uppercase">
                        {edu.degree || edu.institution}
                      </h3>
                      <span className="shrink-0 text-[10.5px] font-medium text-[#333333]">
                        {edu.period}
                      </span>
                    </div>
                    {edu.degree && (
                      <p className="text-[10.5px] text-[#333333]">
                        {edu.institution}
                      </p>
                    )}
                    {edu.gpa && (
                      <p className="text-[10.5px] text-[#444444]">
                        IPK : {edu.gpa}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </section>

            {/* Pengalaman */}
            <section>
              <ModernSectionTitle title="Pengalaman" />
              <div className="space-y-3.5">
                {data.experience.map((exp) => (
                  <div key={exp.id}>
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="text-[11px] font-bold tracking-wide text-[#111111] uppercase">
                        {exp.role || exp.company}
                      </h3>
                      <span className="shrink-0 text-[10.5px] font-medium text-[#333333]">
                        {exp.period}
                      </span>
                    </div>
                    {exp.role && (
                      <p className="mb-1 text-[10.5px] font-semibold text-[#444444]">
                        {exp.company}
                      </p>
                    )}
                    {exp.description && (
                      <ModernDescription text={exp.description} />
                    )}
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>

      {/* Bottom Horizontal Contact Bar */}
      <footer className="mt-5 border-t border-[#111111] pt-3">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-[9.5px] text-[#222222]">
          {data.phone && (
            <span>
              <strong className="font-bold tracking-wider uppercase">
                PHONE:{' '}
              </strong>
              {data.phone}
            </span>
          )}
          {data.email && (
            <span>
              <strong className="font-bold tracking-wider uppercase">
                MAIL:{' '}
              </strong>
              {data.email}
            </span>
          )}
          {data.github && (
            <span>
              <strong className="font-bold tracking-wider uppercase">
                GITHUB:{' '}
              </strong>
              {data.github.replace(/^https?:\/\//, '')}
            </span>
          )}
          {data.website && (
            <span>
              <strong className="font-bold tracking-wider uppercase">
                WEB:{' '}
              </strong>
              {data.website.replace(/^https?:\/\//, '').replace(/\/$/, '')}
            </span>
          )}
          {data.address && (
            <span>
              <strong className="font-bold tracking-wider uppercase">
                ADDRESS:{' '}
              </strong>
              {data.address}
            </span>
          )}
        </div>
      </footer>
    </div>
  );
}
