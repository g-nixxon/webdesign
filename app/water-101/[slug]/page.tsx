import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Download } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { EyebrowLabel } from '@/components/ui/EyebrowLabel';
import { Button } from '@/components/ui/Button';
import { TestimonialList } from '@/components/ui/TestimonialList';
import { FinalCTA } from '@/components/sections/FinalCTA';
import { JourneyPanel } from '@/components/sections/JourneyPanel';
import { JsonLd } from '@/components/seo/JsonLd';
import {
  articles,
  articleStages,
  articlesInJourneyOrder,
} from '@/lib/articles-data';
import { serviceContent, type ServiceContent } from '@/lib/services-data';
import { site } from '@/lib/site';
import { cn } from '@/lib/cn';
import { guidesForService, downloadName } from '@/lib/guides-data';

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const article = articles.find((a) => a.slug === params.slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: `/water-101/${article.slug}` },
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: 'article',
    },
  };
}

// Product shots (public/images/product-*) sit on white and are shown whole;
// install photos fill their frame.
function isProductShot(src: string): boolean {
  return src.startsWith('/images/product-');
}

// Anchor id for an in-article heading, e.g. "What is pH?" -> "what-is-ph".
function headingId(text: string): string {
  return text
    .toLowerCase()
    .replace(/[’']/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export default function ArticlePage({ params }: { params: { slug: string } }) {
  const article = articles.find((a) => a.slug === params.slug);
  if (!article) return notFound();

  const stageIndex = articleStages.findIndex((s) => s.id === article.stage);
  const stage = articleStages[stageIndex];
  const journeyIndex = articlesInJourneyOrder.findIndex((a) => a.slug === article.slug);
  const nextArticle = articlesInJourneyOrder[journeyIndex + 1];
  const relatedServices = (article.relatedServices ?? [])
    .map((slug) => serviceContent[slug])
    .filter((s) => s !== undefined);
  const pageUrl = `${site.url}/water-101/${article.slug}`;

  // The first photo moves up into the hero; the rest stay where they sit.
  const heroIndex = article.body.findIndex((b) => b.image);
  const heroImage = heroIndex >= 0 ? article.body[heroIndex].image : undefined;
  const answer = article.body.find((b) => b.answer)?.answer;

  const toc = article.body
    .filter((b) => b.heading)
    .map((b) => ({ id: headingId(b.heading!), text: b.heading! }));

  // One system gets a feature card partway through the article, just before
  // the middle heading (or after the body when there are too few headings).
  const featured = relatedServices[0];
  const promoBeforeHeading = toc.length >= 3 ? Math.floor(toc.length / 2) : -1;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: article.title,
        description: article.excerpt,
        articleSection: article.category,
        ...(heroImage ? { image: `${site.url}${heroImage.src}` } : {}),
        author: { '@type': 'Organization', name: site.name },
        publisher: { '@type': 'Organization', name: site.name, url: site.url },
        mainEntityOfPage: pageUrl,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: site.url },
          { '@type': 'ListItem', position: 2, name: 'Water 101', item: `${site.url}/water-101` },
          { '@type': 'ListItem', position: 3, name: article.title, item: pageUrl },
        ],
      },
    ],
  };

  let headingCount = 0;

  return (
    <>
      <JsonLd data={jsonLd} />

      {/* Hero */}
      <section className="bg-charcoal text-cream">
        <Container className="grid gap-12 py-14 sm:py-20 lg:grid-cols-12 lg:items-center lg:gap-14">
          <div className="lg:col-span-7">
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-cream/70">
                <li>
                  <Link href="/" className="hover:text-cream">
                    Home
                  </Link>
                </li>
                <li aria-hidden>/</li>
                <li>
                  <Link href="/water-101" className="hover:text-cream">
                    Water 101
                  </Link>
                </li>
                <li aria-hidden>/</li>
                <li>
                  <Link href={`/water-101#${stage.id}`} className="hover:text-cream">
                    {stage.title}
                  </Link>
                </li>
              </ol>
            </nav>
            <EyebrowLabel as="p" className="mt-10">
              Step {stageIndex + 1} of {articleStages.length} · {article.category}
            </EyebrowLabel>
            <h1 className="mt-4 font-serif text-4xl leading-[1.08] tracking-tight text-cream sm:text-5xl">
              {article.title}
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-cream/85 sm:text-lg">
              {article.excerpt}
            </p>
          </div>
          <div className="lg:col-span-5">
            {heroImage ? (
              <figure className="mx-auto max-w-sm lg:ml-auto lg:mr-0">
                <div
                  className={cn(
                    'relative aspect-[4/5] overflow-hidden rounded-sm border border-cream/15',
                    isProductShot(heroImage.src) && 'bg-white',
                  )}
                >
                  <Image
                    src={heroImage.src}
                    alt={heroImage.alt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 384px, 30vw"
                    // Product shots are square with white margins, so filling
                    // this taller frame only trims white from the sides.
                    className="object-cover object-center"
                  />
                </div>
                {heroImage.caption ? (
                  <figcaption className="mt-3 text-sm leading-snug text-cream/70">
                    {heroImage.caption}
                  </figcaption>
                ) : null}
              </figure>
            ) : (
              <JourneyPanel current={article.stage} />
            )}
          </div>
        </Container>
        <div aria-hidden className="red-rule-thick" />
      </section>

      {/* Body + sidebar */}
      <section className="bg-cream py-14 sm:py-20">
        <Container className="lg:grid lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-8">
            <div className="max-w-prose text-base leading-relaxed text-charcoal/85 sm:text-lg">
              {answer ? (
                <div className="border-l-[3px] border-red bg-stone-100 p-6 sm:p-7">
                  <EyebrowLabel as="p">The short answer</EyebrowLabel>
                  <p className="mt-3 font-serif text-lg leading-snug text-charcoal sm:text-xl">
                    {answer}
                  </p>
                </div>
              ) : null}

              {toc.length >= 3 ? (
                <details className="mt-8 rounded-sm border border-stone-300 bg-stone-100 lg:hidden">
                  <summary className="cursor-pointer px-5 py-4 text-eyebrow font-semibold uppercase tracking-widest text-charcoal">
                    In this article
                  </summary>
                  <ol className="space-y-2 px-5 pb-5 text-base">
                    {toc.map((t) => (
                      <li key={t.id}>
                        <a href={`#${t.id}`} className="text-charcoal/85 hover:text-red">
                          {t.text}
                        </a>
                      </li>
                    ))}
                  </ol>
                </details>
              ) : null}

              <div className="mt-8 space-y-6">
                {article.body.map((block, i) => {
                  if (block.answer || i === heroIndex) return null;

                  if (block.image) {
                    return (
                      <figure
                        key={i}
                        className="my-10 max-w-md overflow-hidden rounded-sm border border-stone-300 bg-stone-100"
                      >
                        <div className="relative aspect-[3/4]">
                          <Image
                            src={block.image.src}
                            alt={block.image.alt}
                            fill
                            sizes="(max-width: 640px) 100vw, 448px"
                            className="object-cover object-center"
                          />
                        </div>
                        {block.image.caption ? (
                          <figcaption className="border-t border-stone-300 bg-cream/95 p-3 text-center text-sm text-stone-600">
                            {block.image.caption}
                          </figcaption>
                        ) : null}
                      </figure>
                    );
                  }

                  if (block.heading) {
                    const index = headingCount++;
                    return (
                      <div key={i}>
                        {featured && index === promoBeforeHeading ? (
                          <SystemFeature
                            service={featured}
                            hideImageSrc={heroImage?.src}
                          />
                        ) : null}
                        <h2
                          id={headingId(block.heading)}
                          className="mt-12 scroll-mt-28 font-serif text-2xl leading-tight text-charcoal sm:text-3xl"
                        >
                          {block.heading}
                        </h2>
                      </div>
                    );
                  }

                  if (block.list) {
                    return (
                      <ul key={i} className="space-y-3 pl-1">
                        {block.list.map((item) => (
                          <li key={item} className="flex items-start gap-3">
                            <span
                              aria-hidden
                              className="mt-2.5 inline-block h-1.5 w-1.5 flex-none rounded-full bg-red"
                            />
                            {item}
                          </li>
                        ))}
                      </ul>
                    );
                  }

                  return <p key={i}>{block.paragraph}</p>;
                })}
              </div>

              {featured && promoBeforeHeading < 0 ? (
                <SystemFeature service={featured} hideImageSrc={heroImage?.src} />
              ) : null}
            </div>

            {article.testimonials?.length ? (
              <div className="mt-16 max-w-prose">
                <TestimonialList testimonials={article.testimonials} />
              </div>
            ) : null}

            {relatedServices.length > 1 ? (
              <div className="mt-20">
                <EyebrowLabel as="p">Systems in this article</EyebrowLabel>
                <h2 className="mt-3 font-serif text-3xl leading-tight text-charcoal">
                  See how each one works in your home
                </h2>
                <div className="mt-8 grid gap-5 sm:grid-cols-2">
                  {relatedServices.map((s) => (
                    <SystemCard key={s.slug} service={s} />
                  ))}
                </div>
              </div>
            ) : null}

            {nextArticle ? (
              <Link
                href={`/water-101/${nextArticle.slug}`}
                className="group mt-16 block max-w-prose border-l-[3px] border-red bg-stone-100 p-6 transition-colors hover:bg-stone-300/40 sm:p-7"
              >
                <EyebrowLabel as="p">Next up in Water 101</EyebrowLabel>
                <span className="mt-3 flex items-center justify-between gap-4 font-serif text-xl leading-tight text-charcoal sm:text-2xl">
                  <span>{nextArticle.title}</span>
                  <ArrowRight
                    size={20}
                    className="flex-none transition-transform group-hover:translate-x-1"
                  />
                </span>
              </Link>
            ) : null}
          </div>

          <aside className="hidden lg:col-span-4 lg:block">
            <div className="sticky top-28 space-y-6">
              {toc.length >= 3 ? (
                <nav
                  aria-label="In this article"
                  className="rounded-sm border border-stone-300 bg-stone-100 p-6"
                >
                  <p className="text-eyebrow font-semibold uppercase tracking-widest text-charcoal">
                    In this article
                  </p>
                  <ol className="mt-4 border-l border-stone-300">
                    {toc.map((t) => (
                      <li key={t.id}>
                        <a
                          href={`#${t.id}`}
                          className="-ml-px block border-l-2 border-transparent py-1.5 pl-4 text-sm leading-snug text-charcoal/80 transition-colors hover:border-red hover:text-charcoal"
                        >
                          {t.text}
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              ) : null}
              <div className="rounded-sm border border-stone-300 p-6">
                <p className="font-serif text-xl leading-tight text-charcoal">
                  Get a free in-home water test.
                </p>
                <p className="mt-2 text-sm leading-relaxed text-charcoal/80">
                  A water specialist tests your water and explains the results.
                  No charge, no obligation.
                </p>
                <Button href="/book" className="mt-5 w-full">
                  Book Free Water Test
                </Button>
              </div>
            </div>
          </aside>
        </Container>
      </section>

      <FinalCTA
        eyebrow="Your water, specifically"
        title="Get a free in-home water test."
        description="Articles can only do so much. The fastest way to know what’s in your water is to have a water specialist test it. No charge, no obligation."
      />
    </>
  );
}

// Feature card for the system an article explains, set partway through the
// text. Prefers the product shot, falls back to the install photo, and skips
// whichever one is already the article's hero.
function SystemFeature({
  service,
  hideImageSrc,
}: {
  service: ServiceContent;
  hideImageSrc?: string;
}) {
  const image = [service.products?.[0]?.image, service.asideImage].find(
    (img) => img && img.src !== hideImageSrc,
  );
  const product = image ? isProductShot(image.src) : false;
  const guide = guidesForService(service.slug)[0];
  return (
    <aside className="my-12 overflow-hidden rounded-sm border border-stone-300 bg-stone-100 sm:flex">
      {image ? (
        <div
          className={cn(
            'relative aspect-[4/3] flex-none sm:aspect-auto sm:w-44',
            product && 'bg-white',
          )}
        >
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(max-width: 640px) 100vw, 176px"
            className={product ? 'object-contain p-3' : 'object-cover object-center'}
          />
        </div>
      ) : null}
      <div className="flex-1 border-t-[3px] border-red p-6 sm:border-l-[3px] sm:border-t-0 sm:p-7">
        <EyebrowLabel as="p">The system in this article</EyebrowLabel>
        <p className="mt-3 font-serif text-2xl leading-tight text-charcoal">
          {service.title}
        </p>
        <p className="mt-2 text-base leading-relaxed text-charcoal/80">{service.blurb}</p>
        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
          <Button href={`/services/${service.slug}`} variant="secondary">
            See how we install it
          </Button>
          {guide ? (
            <a
              href={guide.file}
              download={downloadName(guide)}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-charcoal underline decoration-red decoration-2 underline-offset-4 hover:text-red"
            >
              <Download size={15} />
              Download the guide (PDF)
            </a>
          ) : null}
        </div>
      </div>
    </aside>
  );
}

// Card for the systems grid at the end of an article.
function SystemCard({ service }: { service: ServiceContent }) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className="group flex h-full flex-col rounded-sm border border-stone-300 border-t-[3px] border-t-red bg-cream p-6 transition-colors hover:border-charcoal hover:border-t-red"
    >
      <h3 className="font-serif text-xl leading-tight text-charcoal">
        {service.cardTitle ?? service.title}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-charcoal/80">{service.blurb}</p>
      <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-charcoal">
        Learn more
        <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
      </span>
    </Link>
  );
}
