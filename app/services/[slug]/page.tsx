import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { PageHero } from '@/components/sections/PageHero';
import { Accordion } from '@/components/ui/Accordion';
import { Card } from '@/components/ui/Card';
import { EyebrowLabel } from '@/components/ui/EyebrowLabel';
import { TestimonialList } from '@/components/ui/TestimonialList';
import { FinalCTA } from '@/components/sections/FinalCTA';
import { Button } from '@/components/ui/Button';
import { JsonLd } from '@/components/seo/JsonLd';
import { serviceContent } from '@/lib/services-data';
import { articles } from '@/lib/articles-data';
import { site, categoryForService } from '@/lib/site';
import { cn } from '@/lib/cn';
import { guidesForService } from '@/lib/guides-data';
import { GuideCard } from '@/components/ui/GuideCard';

export function generateStaticParams() {
  return Object.keys(serviceContent).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const service = serviceContent[params.slug];
  if (!service) return {};
  return {
    title: service.title,
    description: service.blurb,
    alternates: { canonical: `/services/${service.slug}` },
  };
}

export default function ServiceDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const service = serviceContent[params.slug];
  if (!service) return notFound();

  const category = categoryForService(service.slug);
  const relatedArticles = (service.relatedArticles ?? [])
    .map((slug) => articles.find((a) => a.slug === slug))
    .filter((a) => a !== undefined);
  const siblings = (category?.systems ?? []).filter((s) => s !== service.slug);
  const serviceGuides = guidesForService(service.slug);
  const pageUrl = `${site.url}/services/${service.slug}`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: service.title,
        description: service.blurb,
        serviceType: category?.title ?? service.title,
        url: pageUrl,
        provider: { '@id': `${site.url}/#business` },
        areaServed: site.serviceArea.map((name) => ({ '@type': 'State', name })),
      },
      {
        '@type': 'FAQPage',
        mainEntity: service.faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: site.url },
          { '@type': 'ListItem', position: 2, name: 'Services', item: `${site.url}/services` },
          { '@type': 'ListItem', position: 3, name: service.title, item: pageUrl },
        ],
      },
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <PageHero
        eyebrow={category?.title ?? 'Services'}
        title={service.title}
        description={service.blurb}
      >
        <Link
          href={category ? `/services#${category.id}` : '/services'}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-charcoal underline decoration-red decoration-2 underline-offset-4 hover:text-red"
        >
          <ArrowLeft size={14} />
          All services
        </Link>
      </PageHero>

      {service.bannerImage ? (
        <section className="bg-cream pt-12 sm:pt-16">
          <Container>
            <figure className="overflow-hidden rounded-sm border border-stone-300 bg-stone-100">
              <div className="relative aspect-[3/2] sm:aspect-[16/9]">
                <Image
                  src={service.bannerImage.src}
                  alt={service.bannerImage.alt}
                  fill
                  sizes="(max-width: 1280px) 100vw, 1200px"
                  className="object-cover object-center"
                  priority
                />
              </div>
              {service.bannerImage.caption ? (
                <figcaption className="border-t border-stone-300 bg-cream/95 p-4 text-center text-sm text-stone-600">
                  {service.bannerImage.caption}
                </figcaption>
              ) : null}
            </figure>
          </Container>
        </section>
      ) : null}

      <section className="bg-cream py-20 sm:py-28">
        <Container className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-8">
            <h2 className="font-serif text-2xl text-red sm:text-3xl">
              {service.problemHeading ?? 'What this solves'}
            </h2>
            <p className="mt-4 max-w-prose text-base leading-relaxed text-charcoal/85 sm:text-lg">
              {service.problem}
            </p>

            <div className="mt-14">
              <h2 className="font-serif text-2xl text-red sm:text-3xl">
                {service.howHeading ?? 'How this system works'}
              </h2>
              <ol className="mt-6 space-y-4">
                {service.how.map((step, i) => (
                  <li
                    key={i}
                    className="flex gap-4 border-l-[3px] border-stone-300 pl-5"
                  >
                    <span className="font-serif text-xl text-red">
                      {i + 1}
                    </span>
                    <p className="text-base leading-relaxed text-charcoal/85 sm:text-lg">
                      {step}
                    </p>
                  </li>
                ))}
              </ol>
            </div>

            {service.products?.length ? (
              <div className="mt-14">
                <h2 className="font-serif text-2xl text-red sm:text-3xl">
                  What we install
                </h2>
                <ul
                  className={cn(
                    'mt-6 grid gap-5',
                    service.products.length > 1 && 'sm:grid-cols-2',
                    service.products.length > 2 && 'xl:grid-cols-3',
                  )}
                >
                  {service.products.map((p) => (
                    <li key={p.name}>
                      <figure className="overflow-hidden rounded-sm border border-stone-300 bg-white">
                        <div
                          className={cn(
                            'relative aspect-square',
                            service.products!.length === 1 && 'mx-auto max-w-sm',
                          )}
                        >
                          <Image
                            src={p.image.src}
                            alt={p.image.alt}
                            fill
                            sizes="(max-width: 640px) 100vw, 320px"
                            className="object-contain p-4"
                          />
                        </div>
                        <figcaption className="border-t-[3px] border-red bg-cream px-5 py-4">
                          <span className="block font-serif text-lg leading-tight text-charcoal">
                            {p.name}
                          </span>
                          {p.description ? (
                            <span className="mt-2 block text-sm leading-relaxed text-charcoal/80">
                              {p.description}
                            </span>
                          ) : null}
                        </figcaption>
                      </figure>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            {serviceGuides.length > 0 ? (
              <div className="mt-14">
                <h2 className="font-serif text-2xl text-red sm:text-3xl">
                  {serviceGuides.length === 1 ? 'Take-home guide' : 'Take-home guides'}
                </h2>
                <div className="mt-6 grid gap-5">
                  {serviceGuides.map((g) => (
                    <GuideCard key={g.slug} guide={g} eyebrow="Download and read at home" />
                  ))}
                </div>
              </div>
            ) : null}

            <div className="mt-14">
              <h2 className="font-serif text-2xl text-red sm:text-3xl">
                {service.fitsHomeHeading ?? 'Who this is for'}
              </h2>
              <p className="mt-4 max-w-prose text-base leading-relaxed text-charcoal/85 sm:text-lg">
                {service.fitsHome}
              </p>
            </div>

            <div className="mt-14">
              <h2 className="font-serif text-2xl text-red sm:text-3xl">
                Common Questions
              </h2>
              <div className="mt-6">
                <Accordion
                  items={service.faqs.map((f) => ({
                    question: f.q,
                    answer: <p>{f.a}</p>,
                  }))}
                />
              </div>
            </div>

            {relatedArticles.length > 0 ? (
              <div className="mt-14">
                <h2 className="font-serif text-2xl text-red sm:text-3xl">
                  Learn how it works
                </h2>
                <ul className="mt-6 divide-y divide-stone-300 border-y border-stone-300">
                  {relatedArticles.map((a) => (
                    <li key={a.slug}>
                      <Link
                        href={`/water-101/${a.slug}`}
                        className="group flex items-center justify-between gap-4 py-4 text-base text-charcoal sm:text-lg"
                      >
                        <span className="group-hover:text-red">{a.title}</span>
                        <ArrowRight
                          size={16}
                          className="flex-none transition-transform group-hover:translate-x-1"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            {service.testimonials?.length ? (
              <div className="mt-14">
                <TestimonialList testimonials={service.testimonials} />
              </div>
            ) : null}
          </div>

          <aside className="lg:col-span-4">
            <div className="sticky top-24 space-y-6">
              {service.asideImage ? (
                <figure className="overflow-hidden rounded-sm border border-stone-300 bg-stone-100">
                  <div className="relative aspect-[3/4]">
                    <Image
                      src={service.asideImage.src}
                      alt={service.asideImage.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className="object-cover object-center"
                    />
                  </div>
                  {service.asideImage.caption ? (
                    <figcaption className="border-t border-stone-300 bg-cream/95 p-3 text-center text-xs text-stone-600">
                      {service.asideImage.caption}
                    </figcaption>
                  ) : null}
                </figure>
              ) : null}
              <div className="rounded-sm border border-stone-300 bg-stone-100 p-7 sm:p-9">
              <EyebrowLabel>What’s Included</EyebrowLabel>
              <ul className="mt-6 space-y-3">
                {service.includes.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm text-charcoal/90"
                  >
                    <span
                      aria-hidden
                      className="mt-2 inline-block h-1.5 w-1.5 flex-none rounded-full bg-red"
                    />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-8 border-t border-stone-300 pt-6">
                <Button href="/book" size="lg" className="w-full">
                  Book Free Water Test
                </Button>
                <p className="mt-3 text-center text-xs text-stone-600">
                  No charge. No obligation.
                </p>
              </div>
              </div>
            </div>
          </aside>
        </Container>
      </section>

      {category && siblings.length > 0 ? (
        <section className="border-t border-stone-300 bg-stone-100 py-20 sm:py-24">
          <Container>
            <EyebrowLabel>{category.title}</EyebrowLabel>
            <h2 className="mt-4 font-serif text-3xl leading-tight text-charcoal sm:text-4xl">
              Other systems in this category
            </h2>
            <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {siblings.map((slug) => {
                const sibling = serviceContent[slug];
                if (!sibling) return null;
                return (
                  <Card
                    key={slug}
                    title={sibling.cardTitle ?? sibling.title}
                    description={sibling.blurb}
                    href={`/services/${slug}`}
                  />
                );
              })}
            </div>
          </Container>
        </section>
      ) : null}

      <FinalCTA
        eyebrow="The next step"
        title="See what your water actually needs."
        description="Every system we install starts with a free in-home test. We won’t recommend anything until we’ve seen the results together."
      />
    </>
  );
}
