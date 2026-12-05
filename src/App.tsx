import { useEffect, useState } from 'react';
import { LayoutTemplate, Printer, RotateCcw } from 'lucide-react';
import { CvForm } from './components/CvForm';
import { CvPreview } from './components/CvPreview';
import { CvPreviewAts } from './components/CvPreviewAts';
import { CvPreviewModern } from './components/CvPreviewModern';
import { CvPreviewSidebar } from './components/CvPreviewSidebar';
import { CvPreviewYellow } from './components/CvPreviewYellow';
import { defaultCvData } from './data/defaultCv';
import { CvData } from './types/cv';

const STORAGE_KEY = 'cvmaker_data_v9';
const TEMPLATE_KEY = 'cvmaker_template_v1';

type CvTemplate =
  | 'classic-navy'
  | 'modern-mono'
  | 'sidebar-gold'
  | 'yellow-editorial'
  | 'ats-friendly';

function loadInitialTemplate(): CvTemplate {
  try {
    const saved = localStorage.getItem(TEMPLATE_KEY);
    if (
      saved === 'modern-mono' ||
      saved === 'sidebar-gold' ||
      saved === 'yellow-editorial' ||
      saved === 'ats-friendly'
    ) {
      return saved;
    }
    return 'classic-navy';
  } catch {
    return 'classic-navy';
  }
}

function loadInitialData(): CvData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultCvData;
    return { ...defaultCvData, ...(JSON.parse(raw) as Partial<CvData>) };
  } catch {
    return defaultCvData;
  }
}

export default function App() {
  const [cvData, setCvData] = useState<CvData>(loadInitialData);
  const [template, setTemplate] = useState<CvTemplate>(loadInitialTemplate);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cvData));
    } catch {
      // Ignore storage quota errors (e.g. large base64 photos)
    }
  }, [cvData]);

  useEffect(() => {
    try {
      localStorage.setItem(TEMPLATE_KEY, template);
    } catch {
      // Ignore storage errors
    }
  }, [template]);

  const handleReset = () => {
    setCvData(defaultCvData);
    localStorage.removeItem(STORAGE_KEY);
  };

  return (
    <div className="print-shell min-h-screen bg-slate-100">
      {/* Top Action Bar */}
      <header className="no-print sticky top-0 z-30 border-b border-slate-200 bg-white px-5 py-3">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4">
          <div>
            <h1 className="text-base font-bold text-[#27395B]">CV Maker</h1>
            <p className="text-xs text-slate-500">
              Edit data di kiri, preview A4 otomatis update di kanan
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {/* Template Switcher */}
            <div className="inline-flex items-center rounded border border-slate-300 bg-slate-100 p-0.5">
              <span className="hidden items-center gap-1 px-2 text-xs font-medium text-slate-500 sm:inline-flex">
                <LayoutTemplate className="h-3.5 w-3.5" />
                Format:
              </span>
              <button
                type="button"
                onClick={() => setTemplate('classic-navy')}
                className={`rounded-sm px-2.5 py-1 text-xs font-semibold transition-colors ${
                  template === 'classic-navy'
                    ? 'bg-[#27395B] text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Navy Klasik
              </button>
              <button
                type="button"
                onClick={() => setTemplate('modern-mono')}
                className={`rounded-sm px-2.5 py-1 text-xs font-semibold transition-colors ${
                  template === 'modern-mono'
                    ? 'bg-[#111111] text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Minimalis
              </button>
              <button
                type="button"
                onClick={() => setTemplate('sidebar-gold')}
                className={`rounded-sm px-2.5 py-1 text-xs font-semibold transition-colors ${
                  template === 'sidebar-gold'
                    ? 'bg-[#2C3542] text-[#F0B429]'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Sidebar Emas
              </button>
              <button
                type="button"
                onClick={() => setTemplate('yellow-editorial')}
                className={`rounded-sm px-2.5 py-1 text-xs font-semibold transition-colors ${
                  template === 'yellow-editorial'
                    ? 'bg-[#EFE13B] text-[#1E1E1E]'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Kuning Editorial
              </button>
              <button
                type="button"
                onClick={() => setTemplate('ats-friendly')}
                className={`rounded-sm px-2.5 py-1 text-xs font-semibold transition-colors ${
                  template === 'ats-friendly'
                    ? 'bg-neutral-900 text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                ATS Friendly
              </button>
            </div>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded bg-[#27395B] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#1e2d48]"
            >
              <Printer className="h-3.5 w-3.5" />
              Print / Save PDF
            </button>
          </div>
        </div>
      </header>

      {/* Main Split View */}
      <main className="print-main mx-auto flex max-w-[1440px] flex-col gap-6 p-5 lg:flex-row lg:items-start">
        {/* Left Editor */}
        <aside className="no-print w-full shrink-0 lg:w-[420px]">
          <CvForm data={cvData} onChange={setCvData} />
        </aside>

        {/* Right A4 Preview */}
        <section className="print-section flex-1 overflow-x-auto pb-8">
          {template === 'classic-navy' && <CvPreview data={cvData} />}
          {template === 'modern-mono' && <CvPreviewModern data={cvData} />}
          {template === 'sidebar-gold' && <CvPreviewSidebar data={cvData} />}
          {template === 'yellow-editorial' && <CvPreviewYellow data={cvData} />}
          {template === 'ats-friendly' && <CvPreviewAts data={cvData} />}
        </section>
      </main>
    </div>
  );
}
