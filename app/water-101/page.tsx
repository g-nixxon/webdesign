import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { JourneyPanel } from '@/components/sections/JourneyPanel';
import { EyebrowLabel } from '@/components/ui/EyebrowLabel';
import { FinalCTA } from '@/components/sections/FinalCTA';
import { articles, articleStages } from '@/lib/articles-data';
import { guides } from '@/lib/guides-data';
import { GuideCard } from '@/components/ui/GuideCard';

export const metadata: Metadata = {
  title: 'Water 101: A Plain-Language Guide',
  description:
    'Articles and guides on water quality, filtration, testing, and maintenance, written for homeowners, not chemists.',
  alternates: { canonical: '/water-101' },
};

export default function WaterEducationHub() {
  return (
    <>
      <section className="bg-charcoal text-cream">
        <Container className="grid gap-12 py-16 sm:py-24 lg:grid-cols-12 lg:items-center lg:gap-14">
          <div className="lg:col-span-7">
            <EyebrowLabel as="p">Water 101</EyebrowLabel>
            <h1 className="mt-4 font-serif text-4xl leading-[1.05] tracking-tight text-cream sm:text-5xl md:text-6xl">
              Plain-language guides to your water.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-cream/85 sm:text-lg">
              Short, useful reads that help you understand what’s in your
              water, what filters actually do, and when to call a professional.
              Written by people who do this for a living.
            </p>
          </div>
          <div className="lg:col-span-5">
            <JourneyPanel showCounts />
          </div>
        </Container>
        <div aria-hidden className="red-rule-thick" />
      </section>

      <section className="bg-cream py-20 sm:py-28">
        <Container>
          <ol className="space-y-20 sm:space-y-24">
            {articleStages.map((stage, i) => {
              const stageArticles = articles.filter((a) => a.stage === stage.id);
              if (stageArticles.length === 0) return null;
              return (
                <li key={stage.id} id={stage.id} className="scroll-mt-24">
                  <div className="flex items-baseline gap-5 border-b border-stone-300 pb-6">
                    <span className="font-serif text-3xl text-red sm:text-4xl">
                      {i + 1}
                    </span>
                    <div>
                      <h2 className="font-serif text-2xl leading-tight text-charcoal sm:text-3xl">
                        {stage.title}
                      </h2>
                      <p className="mt-2 text-base leading-relaxed text-charcoal/80">
                        {stage.description}
                      </p>
                    </div>
                  </div>

                  <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
                    {stageArticles.map((a) => (
                      <li key={a.slug}>
                        <Link
                          href={`/water-101/${a.slug}`}
                          className="group flex h-full flex-col rounded-sm border border-stone-300 border-t-[3px] border-t-red bg-stone-100 p-7 transition-colors hover:border-charcoal hover:border-t-red sm:p-8"
                        >
                          <EyebrowLabel>{a.category}</EyebrowLabel>
                          <h3 className="mt-4 font-serif text-xl leading-tight text-charcoal sm:text-2xl">
                            <span className="bg-gradient-to-r from-red to-red bg-[length:0%_2px] bg-left-bottom bg-no-repeat pb-1 transition-[background-size] duration-300 group-hover:bg-[length:100%_2px]">
                              {a.title}
                            </span>
                          </h3>
                          <p className="mt-3 flex-1 text-sm leading-relaxed text-charcoal/80">
                            {a.excerpt}
                          </p>
                          <div className="mt-6 flex items-center justify-end border-t border-stone-300 pt-4">
                            <span className="flex items-center gap-1 text-xs font-medium text-charcoal">
                              Read
                              <ArrowRight
                                size={12}
                                className="transition-transform group-hover:translate-x-1"
                              />
                            </span>
                          </div>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
              );
            })}
          </ol>
        </Container>
      </section>

      {guides.length > 0 ? (
        <section id="guides" className="scroll-mt-24 border-t border-stone-300 bg-stone-100 py-20 sm:py-24">
          <Container>
            <div className="max-w-2xl">
              <EyebrowLabel>Take-home guides</EyebrowLabel>
              <h2 className="mt-4 font-serif text-3xl leading-tight text-charcoal sm:text-4xl">
                Download a guide and read it at home.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-charcoal/80 sm:text-lg">
                Each guide covers one system we install: the problem it solves,
                how it works, and its specifications.
              </p>
            </div>
            <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {guides.map((g) => (
                <li key={g.slug}>
                  <GuideCard guide={g} />
                </li>
              ))}
            </ul>
          </Container>
        </section>
      ) : null}

      <FinalCTA
        eyebrow="Skip the reading"
        title="Get answers about your specific water."
        description="A free in-home water test is the fastest way to know what you’re actually drinking."
      />
    </>
  );
}
