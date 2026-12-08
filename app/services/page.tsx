import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { PageHero } from '@/components/sections/PageHero';
import { Card } from '@/components/ui/Card';
import { EyebrowLabel } from '@/components/ui/EyebrowLabel';
import { FinalCTA } from '@/components/sections/FinalCTA';
import { serviceCategories } from '@/lib/site';
import { serviceContent } from '@/lib/services-data';
import { cn } from '@/lib/cn';

export const metadata: Metadata = {
  title: 'Water Filtration Services',
  description:
    'Water filter systems installed by Filter Tech across Georgia, Alabama, the Carolinas, and Florida: whole-house filters, iron removal, softeners, acid neutralizers, UV lights, reverse osmosis, and alkaline-hydrogen drinking water.',
  alternates: { canonical: '/services' },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Filtration that fits the water, and the home."
        description="We install the right system for the actual problem. Most homes need one or two of these. Almost none need all of them. Every installation starts with a free in-home water test."
      />

      {serviceCategories.map((category, i) => (
        <section
          key={category.id}
          id={category.id}
          className={cn(
            'scroll-mt-24 py-20 sm:py-24',
            i % 2 === 1 ? 'border-y border-stone-300 bg-stone-100' : 'bg-cream',
          )}
        >
          <Container className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <EyebrowLabel>{category.eyebrow}</EyebrowLabel>
              <h2 className="mt-4 font-serif text-3xl leading-tight text-charcoal sm:text-4xl">
                {category.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-charcoal/85 sm:text-lg">
                {category.intro}
              </p>
              {category.image ? (
                <figure className="mt-8 max-w-md overflow-hidden rounded-sm border border-stone-300 bg-stone-100 lg:max-w-none">
                  <div className="relative aspect-[3/4]">
                    <Image
                      src={category.image.src}
                      alt={category.image.alt}
                      fill
                      sizes="(max-width: 1024px) 448px, 40vw"
                      className="object-cover object-center"
                    />
                  </div>
                  {category.image.caption ? (
                    <figcaption className="border-t border-stone-300 bg-cream/95 p-3 text-center text-xs text-stone-600">
                      {category.image.caption}
                    </figcaption>
                  ) : null}
                </figure>
              ) : null}
            </div>

            <div className="lg:col-span-7">
              <div className="grid gap-5 sm:grid-cols-2">
                {category.systems.map((slug) => {
                  const system = serviceContent[slug];
                  if (!system) return null;
                  return (
                    <Card
                      key={slug}
                      title={system.cardTitle ?? system.title}
                      description={system.blurb}
                      href={`/services/${slug}`}
                      className={cn(
                        category.systems.length === 1 && 'sm:col-span-2',
                      )}
                    />
                  );
                })}
              </div>
            </div>
          </Container>
        </section>
      ))}

      <section className="bg-cream py-16 sm:py-20">
        <Container size="prose">
          <Link
            href="/water-101/when-you-need-more-than-one-water-filtration-system"
            className="group block rounded-sm border border-stone-300 bg-stone-100 p-7 transition-colors hover:border-charcoal sm:p-9"
          >
            <EyebrowLabel>Water 101</EyebrowLabel>
            <p className="mt-3 font-serif text-2xl leading-tight text-charcoal">
              Wondering if you need more than one system?
            </p>
            <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-charcoal">
              Read how we decide
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </span>
          </Link>
        </Container>
      </section>

      <FinalCTA
        eyebrow="Not sure which you need?"
        title="Let’s test your water first."
        description="The right system depends on what’s actually in your water. The test is free and takes about twenty minutes."
      />
    </>
  );
}
