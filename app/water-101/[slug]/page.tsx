import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { EyebrowLabel } from '@/components/ui/EyebrowLabel';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { TestimonialList } from '@/components/ui/TestimonialList';
import { JsonLd } from '@/components/seo/JsonLd';
import {
  articles,
  articleStages,
  articlesInJourneyOrder,
} from '@/lib/articles-data';
import { serviceContent } from '@/lib/services-data';
import { site } from '@/lib/site';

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

export default function ArticlePage({ params }: { params: { slug: string } }) {
  const article = articles.find((a) => a.slug === params.slug);
  if (!article) return notFound();

  const stageIndex = articleStages.findIndex((s) => s.id === article.stage);
  const journeyIndex = articlesInJourneyOrder.findIndex((a) => a.slug === article.slug);
  const nextArticle = articlesInJourneyOrder[journeyIndex + 1];
  const relatedServices = (article.relatedServices ?? [])
    .map((slug) => serviceContent[slug])
    .filter((s) => s !== undefined);
  const firstImage = article.body.find((b) => b.image)?.image;
  const pageUrl = `${site.url}/water-101/${article.slug}`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: article.title,
        description: article.excerpt,
        articleSection: article.category,
        ...(firstImage ? { image: `${site.url}${firstImage.src}` } : {}),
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

  return (
    <>
      <JsonLd data={jsonLd} />
      <article className="bg-cream pb-20 pt-12 sm:pb-28 sm:pt-16">
        <Container size="prose">
          <Link
            href="/water-101"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-charcoal underline decoration-red decoration-2 underline-offset-4 hover:text-red"
          >
            <ArrowLeft size={14} />
            Back to Water 101
          </Link>
          <header className="mt-8 border-b border-stone-300 pb-10">
            <EyebrowLabel>
              Step {stageIndex + 1} of {articleStages.length} · {article.category}
            </EyebrowLabel>
            <h1 className="mt-4 font-serif text-3xl leading-[1.1] tracking-tight text-charcoal sm:text-5xl">
              {article.title}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-charcoal/80 sm:text-lg">
              {article.excerpt}
            </p>
          </header>

          <div className="mt-10 space-y-6 text-base leading-relaxed text-charcoal/85 sm:text-lg">
            {article.body.map((block, i) => {
              if (block.image) {
                return (
                  <figure
                    key={i}
                    className="mx-auto my-10 max-w-md overflow-hidden rounded-sm border border-stone-300 bg-stone-100"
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
                return (
                  <h2
                    key={i}
                    className="mt-12 font-serif text-2xl leading-tight text-charcoal sm:text-3xl"
                  >
                    {block.heading}
                  </h2>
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

          {article.testimonials?.length ? (
            <div className="mt-16">
              <TestimonialList testimonials={article.testimonials} />
            </div>
          ) : null}

          {relatedServices.length > 0 ? (
            <div className="mt-16">
              <EyebrowLabel>
                {relatedServices.length === 1
                  ? 'The system in this article'
                  : 'Systems in this article'}
              </EyebrowLabel>
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                {relatedServices.map((s) => (
                  <Card
                    key={s.slug}
                    title={s.cardTitle ?? s.title}
                    description={s.blurb}
                    href={`/services/${s.slug}`}
                    className={relatedServices.length === 1 ? 'sm:col-span-2' : undefined}
                  />
                ))}
              </div>
            </div>
          ) : null}

          {nextArticle ? (
            <Link
              href={`/water-101/${nextArticle.slug}`}
              className="group mt-16 block border-y border-stone-300 py-6"
            >
              <EyebrowLabel>Next up in Water 101</EyebrowLabel>
              <span className="mt-3 flex items-center justify-between gap-4 font-serif text-xl leading-tight text-charcoal sm:text-2xl">
                <span className="group-hover:text-red">{nextArticle.title}</span>
                <ArrowRight
                  size={20}
                  className="flex-none transition-transform group-hover:translate-x-1"
                />
              </span>
            </Link>
          ) : null}

          {/* End-of-article CTA */}
          <aside className="mt-16 rounded-sm border border-stone-300 bg-stone-100 p-7 sm:p-10">
            <EyebrowLabel>Your Water, Specifically</EyebrowLabel>
            <h2 className="mt-4 font-serif text-2xl leading-tight text-charcoal sm:text-3xl">
              Get a free in-home water test.
            </h2>
            <p className="mt-3 max-w-prose text-base leading-relaxed text-charcoal/80">
              Articles can only do so much. The fastest way to know what’s in
              your water is to have a water specialist test it. No
              charge, no obligation.
            </p>
            <div className="mt-6">
              <Button href="/book" size="lg">
                Book Your Free Water Test
              </Button>
            </div>
          </aside>
        </Container>
      </article>
    </>
  );
}
