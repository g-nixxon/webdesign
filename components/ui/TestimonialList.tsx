import type { Testimonial } from '@/lib/content-types';
import { EyebrowLabel } from './EyebrowLabel';

// Renders nothing until real reviews are added to the page's data, so the
// slot can sit on every article and service page without showing up empty.
export function TestimonialList({
  testimonials,
  eyebrow = 'From Our Customers',
}: {
  testimonials?: Testimonial[];
  eyebrow?: string;
}) {
  if (!testimonials?.length) return null;

  return (
    <div>
      <EyebrowLabel>{eyebrow}</EyebrowLabel>
      <ul className="mt-6 grid gap-5">
        {testimonials.map((t) => (
          <li key={`${t.name}-${t.quote.slice(0, 24)}`}>
            <figure className="border-l-[3px] border-red bg-stone-100 p-6 sm:p-7">
              <blockquote className="font-serif text-lg leading-relaxed text-charcoal">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-4 text-sm text-stone-600">
                {t.name}
                {t.town ? `, ${t.town}` : ''}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </div>
  );
}
