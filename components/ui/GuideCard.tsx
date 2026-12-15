import { Download, FileText } from 'lucide-react';
import { downloadName, type Guide } from '@/lib/guides-data';
import { EyebrowLabel } from './EyebrowLabel';

// A downloadable PDF guide. The link saves the file with a readable name.
export function GuideCard({
  guide,
  eyebrow = 'Take-home guide',
}: {
  guide: Guide;
  eyebrow?: string;
}) {
  return (
    <a
      href={guide.file}
      download={downloadName(guide)}
      className="group flex h-full items-start gap-5 rounded-sm border border-stone-300 border-l-[3px] border-l-red bg-white p-6 transition-colors hover:border-charcoal hover:border-l-red"
    >
      <span
        aria-hidden
        className="flex h-12 w-10 flex-none items-center justify-center rounded-sm bg-charcoal text-cream"
      >
        <FileText size={20} />
      </span>
      <span className="flex flex-1 flex-col">
        <EyebrowLabel>{eyebrow}</EyebrowLabel>
        <span className="mt-2 block font-serif text-xl leading-tight text-charcoal">
          {guide.title}
        </span>
        <span className="mt-2 block flex-1 text-sm leading-relaxed text-charcoal/80">
          {guide.description}
        </span>
        <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-charcoal group-hover:text-red">
          <Download size={15} />
          Download PDF · {guide.pages} {guide.pages === 1 ? 'page' : 'pages'}
        </span>
      </span>
    </a>
  );
}
