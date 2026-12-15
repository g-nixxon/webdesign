import Link from 'next/link';
import { articles, articleStages, type ArticleStage } from '@/lib/articles-data';
import { cn } from '@/lib/cn';

// The four Water 101 steps as a panel for dark (charcoal) sections. Used in
// the Water 101 hero and in article heroes that have no photo.
export function JourneyPanel({
  current,
  showCounts = false,
}: {
  current?: ArticleStage;
  showCounts?: boolean;
}) {
  return (
    <nav
      aria-label="Water 101 steps"
      className="rounded-sm border border-cream/15 bg-cream/5 p-6 sm:p-7"
    >
      <p className="text-eyebrow font-semibold uppercase tracking-widest text-cream/60">
        The Water 101 journey
      </p>
      <ol className="mt-5 space-y-1">
        {articleStages.map((stage, i) => {
          const isCurrent = stage.id === current;
          const count = articles.filter((a) => a.stage === stage.id).length;
          return (
            <li key={stage.id}>
              <Link
                href={`/water-101#${stage.id}`}
                aria-current={isCurrent ? 'step' : undefined}
                className={cn(
                  'flex items-baseline gap-4 border-l-2 py-2.5 pl-4 pr-2 transition-colors',
                  isCurrent
                    ? 'border-red bg-cream/10 text-cream'
                    : 'border-transparent text-cream/75 hover:border-cream/40 hover:text-cream',
                )}
              >
                <span className="font-serif text-lg text-red">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="flex-1 text-base">{stage.title}</span>
                {showCounts ? (
                  <span className="text-xs text-cream/50">
                    {count} {count === 1 ? 'article' : 'articles'}
                  </span>
                ) : null}
              </Link>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
