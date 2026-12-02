import { CvData } from '../types/cv';

interface CvPreviewAtsProps {
  data: CvData;
}

function AtsSectionTitle({ title }: { title: string }) {
  return (
    <h2 className="mt-4 mb-2 border-b-[1.5px] border-neutral-900 pb-0.5 text-[11.5px] font-bold tracking-wider text-neutral-900 uppercase">
      {title}
    </h2>
  );
}

function AtsDescription({ text }: { text: string }) {
  const lines = text
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);

  const bullets = lines.filter(
    (line) => line.startsWith('- ') || line.startsWith('• '),
  );
  const paragraphs = lines.filter(
    (line) => !line.startsWith('- ') && !line.startsWith('• '),
  );

  return (
    <div className="mt-1 space-y-1 text-[10.5px] leading-[1.48] text-neutral-800">
      {paragraphs.map((p, idx) => (
        <p key={idx}>{p}</p>
      ))}
      {bullets.length > 0 && (
        <ul className="list-disc space-y-0.5 pl-5">
          {bullets.map((b, idx) => (
            <li key={idx}>{b.slice(2)}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function CvPreviewAts({ data }: CvPreviewAtsProps) {
  const contactParts = [
    data.phone,
    data.email,
    data.github ? data.github.replace(/^https?:\/\//, '') : '',
    data.website
      ? data.website.replace(/^https?:\/\//, '').replace(/\/$/, '')
      : '',
  ].filter(Boolean);

  return (
    <div className="print-area cv-sans mx-auto min-h-[297mm] w-[210mm] bg-white px-[18mm] py-[14mm] text-neutral-900 shadow-md">
      {/* ATS Header: Pure text, single column */}
      <header className="border-b-2 border-neutral-900 pb-3 text-center">
        <h1 className="text-[22px] font-bold tracking-wide text-neutral-950 uppercase">
          {data.fullName || 'NAMA LENGKAP'}
        </h1>
        <p className="mt-0.5 text-[12px] font-semibold text-neutral-700">
          {data.subtitle || 'Posisi / Bidang Keahlian'}
        </p>
        {data.address && (
          <p className="mt-1.5 text-[10px] text-neutral-700">{data.address}</p>
        )}
        {contactParts.length > 0 && (
          <p className="mt-0.5 text-[10px] text-neutral-800">
            {contactParts.join('  |  ')}
          </p>
        )}
      </header>

      {/* Ringkasan Profesional */}
      {data.about && (
        <section>
          <AtsSectionTitle title="Ringkasan Profesional" />
          <p className="text-left text-[10.5px] leading-[1.52] whitespace-pre-line text-neutral-800">
            {data.about}
          </p>
        </section>
      )}

      {/* Pengalaman Kerja & Organisasi */}
      {data.experience.length > 0 && (
        <section>
          <AtsSectionTitle title="Pengalaman Kerja & Organisasi" />
          <div className="space-y-3">
            {data.experience.map((exp) => (
              <article key={exp.id}>
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-[11px] font-bold text-neutral-950">
                    {exp.role || exp.company}
                    {exp.role && exp.company ? ` — ${exp.company}` : ''}
                  </h3>
                  <span className="shrink-0 text-[10.5px] font-semibold text-neutral-800">
                    {exp.period}
                  </span>
                </div>
                {exp.description && <AtsDescription text={exp.description} />}
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Pendidikan */}
      {data.education.length > 0 && (
        <section>
          <AtsSectionTitle title="Pendidikan" />
          <div className="space-y-1.5">
            {data.education.map((edu) => (
              <div
                key={edu.id}
                className="flex items-baseline justify-between gap-4"
              >
                <div className="text-[10.5px] text-neutral-800">
                  <span className="font-bold text-neutral-950">
                    {edu.institution}
                  </span>
                  {edu.degree && <span> — {edu.degree}</span>}
                  {edu.gpa && <span> (IPK: {edu.gpa})</span>}
                </div>
                <span className="shrink-0 text-[10.5px] font-semibold text-neutral-800">
                  {edu.period}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Keahlian */}
      {data.skills.length > 0 && (
        <section>
          <AtsSectionTitle title="Keahlian" />
          <p className="text-[10.5px] leading-[1.55] text-neutral-800">
            {data.skills.join(' • ')}
          </p>
        </section>
      )}

      {/* Bahasa */}
      {data.languages.length > 0 && (
        <section>
          <AtsSectionTitle title="Bahasa" />
          <p className="text-[10.5px] text-neutral-800">
            {data.languages
              .map((lang) =>
                lang.level ? `${lang.name} (${lang.level})` : lang.name,
              )
              .join(' • ')}
          </p>
        </section>
      )}
    </div>
  );
}
