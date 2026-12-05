import { CvData } from '../types/cv';

interface CvPreviewAtsProps {
  data: CvData;
}

function AtsSectionTitle({ title }: { title: string }) {
  return (
    <h2 className="mt-2.5 mb-1 border-b border-neutral-800 pb-0.5 text-[10.5px] font-bold tracking-wider text-neutral-900 uppercase">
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
    <div className="mt-0.5 space-y-0.5 text-[9.3px] leading-[1.36] text-neutral-800">
      {paragraphs.map((p, idx) => (
        <p key={idx}>{p}</p>
      ))}
      {bullets.length > 0 && (
        <ul className="list-disc space-y-0.5 pl-4">
          {bullets.map((b, idx) => (
            <li key={idx}>{b.slice(2)}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

function groupSkillsForAts(skills: string[]) {
  const core: string[] = [];
  const ui: string[] = [];
  const tools: string[] = [];
  const methods: string[] = [];
  const soft: string[] = [];

  for (const skill of skills) {
    const lower = skill.toLowerCase();
    if (
      lower.includes('problem solving') ||
      lower.includes('komunikasi') ||
      lower.includes('kerja tim') ||
      lower.includes('manajemen waktu') ||
      lower.includes('adaptif') ||
      lower.includes('kepemimpinan')
    ) {
      soft.push(skill);
    } else if (
      /\bai\b/.test(lower) ||
      lower.includes('ai-') ||
      lower.includes('agentic') ||
      lower.includes('agile')
    ) {
      methods.push(skill);
    } else if (
      lower.includes('tailwind') ||
      lower.includes('css') ||
      /\bui\b/.test(lower)
    ) {
      ui.push(skill);
    } else if (
      lower.includes('mysql') ||
      lower.includes('postgres') ||
      lower.includes('database') ||
      lower.includes('git')
    ) {
      tools.push(skill);
    } else {
      core.push(skill);
    }
  }

  return [
    { label: 'Core', items: core },
    { label: 'UI & Styling', items: ui },
    { label: 'Database & Tools', items: tools },
    { label: 'Methods', items: methods },
    { label: 'Soft Skills', items: soft },
  ].filter((group) => group.items.length > 0);
}

const FEATURED_PROJECTS = [
  {
    name: 'CoreTax Simulator',
    tools: 'React, TypeScript, Laravel, Tailwind CSS',
    impact:
      'Membangun simulasi sistem administrasi perpajakan interaktif berbasis web dengan alur pelaporan terstruktur.',
  },
  {
    name: 'Ekosistem Portal Akademik IAI Persis',
    tools: 'Laravel, Blade, MySQL, JavaScript',
    impact:
      'Mengembangkan sistem Perpustakaan, MBKM, PMB, Pasca, Penerbitan, e-SPMI, dan SIM Microteaching untuk kebutuhan kampus.',
  },
  {
    name: 'Sistem Absensi & Scanner Event (Kadin & Asita)',
    tools: 'Laravel, Flutter, Dart, REST API',
    impact:
      'Mengintegrasikan dashboard admin web dengan aplikasi mobile scanner QR/barcode untuk pencatatan kehadiran real-time.',
  },
  {
    name: 'CV Maker Web App',
    tools: 'React, TypeScript, Tailwind CSS, HTML5 Canvas',
    impact:
      'Membuat aplikasi pembuat CV multi-format (termasuk ATS Friendly) dengan fitur crop foto interaktif dan export PDF A4.',
  },
];

export function CvPreviewAts({ data }: CvPreviewAtsProps) {
  const contactParts = [
    data.phone,
    data.address,
    data.email,
    data.github ? data.github.replace(/^https?:\/\//, '') : '',
    data.website
      ? data.website.replace(/^https?:\/\//, '').replace(/\/$/, '')
      : '',
  ].filter(Boolean);

  const skillGroups = groupSkillsForAts(data.skills);

  return (
    <div className="print-area cv-sans mx-auto min-h-[297mm] w-[210mm] bg-white px-[14mm] py-[10mm] text-neutral-900 shadow-md">
      {/* Centered ATS Header */}
      <header className="text-center">
        <h1 className="text-[22px] font-extrabold tracking-wide text-[#0F172A] uppercase">
          {data.fullName || 'NAMA LENGKAP'}
        </h1>
        <p className="mt-0.5 text-[10.5px] font-medium tracking-[0.18em] text-neutral-700 uppercase">
          {data.subtitle || 'Posisi / Bidang Keahlian'}
        </p>

        {contactParts.length > 0 && (
          <div className="mt-2.5 flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5 border-y border-neutral-800 py-1 text-[8.8px] leading-snug text-neutral-800">
            {contactParts.map((part, idx) => (
              <span key={idx}>
                {idx > 0 && <span className="mr-2 text-neutral-400">|</span>}
                {part}
              </span>
            ))}
          </div>
        )}
      </header>

      {/* Ringkasan Profesional */}
      {data.about && (
        <section>
          <AtsSectionTitle title="Ringkasan Profesional" />
          <p className="text-left text-[9.3px] leading-[1.4] whitespace-pre-line text-neutral-800">
            {data.about}
          </p>
        </section>
      )}

      {/* Pendidikan */}
      {data.education.length > 0 && (
        <section>
          <AtsSectionTitle title="Pendidikan" />
          <div className="space-y-0.5 text-[9.3px] leading-[1.35] text-neutral-800">
            {data.education.map((edu) => (
              <p key={edu.id}>
                {edu.degree && (
                  <span className="font-semibold text-neutral-950">
                    {edu.degree} |{' '}
                  </span>
                )}
                <span className="font-semibold text-neutral-900">
                  {edu.institution}
                </span>
                {' | '}
                <span>{edu.period}</span>
                {edu.gpa && <span> (IPK: {edu.gpa})</span>}
              </p>
            ))}
          </div>
        </section>
      )}

      {/* Pengalaman */}
      {data.experience.length > 0 && (
        <section>
          <AtsSectionTitle title="Pengalaman" />
          <div className="space-y-2">
            {data.experience.map((exp) => (
              <article key={exp.id}>
                <p className="text-[9.6px] font-semibold text-neutral-950">
                  {[exp.company, exp.role, exp.period]
                    .filter(Boolean)
                    .join('  |  ')}
                </p>
                {exp.description && <AtsDescription text={exp.description} />}
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Keahlian (Grouped) */}
      {(skillGroups.length > 0 || data.languages.length > 0) && (
        <section>
          <AtsSectionTitle title="Keahlian" />
          <div className="space-y-0.5 text-[9.3px] leading-[1.38] text-neutral-800">
            {skillGroups.map((group) => (
              <p key={group.label}>
                <strong className="font-semibold text-neutral-950">
                  {group.label}:{' '}
                </strong>
                {group.items.join(', ')}
              </p>
            ))}
            {data.languages.length > 0 && (
              <p>
                <strong className="font-semibold text-neutral-950">
                  Bahasa:{' '}
                </strong>
                {data.languages
                  .map((lang) =>
                    lang.level ? `${lang.name} (${lang.level})` : lang.name,
                  )
                  .join(', ')}
              </p>
            )}
          </div>
        </section>
      )}

      {/* Proyek Unggulan */}
      <section>
        <AtsSectionTitle title="Proyek Unggulan" />
        <div className="space-y-1.5">
          {FEATURED_PROJECTS.map((proj) => (
            <div key={proj.name} className="text-[9.3px] leading-[1.35] text-neutral-800">
              <p className="font-semibold text-neutral-950">
                {proj.name}{' '}
                <span className="font-normal text-neutral-700">
                  | {proj.tools}
                </span>
              </p>
              <ul className="mt-0.5 list-disc pl-4">
                <li>{proj.impact}</li>
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
