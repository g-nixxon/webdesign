// Shared content shapes for service pages and Water 101 articles.

export interface ContentImage {
  src: string;
  alt: string;
  caption?: string;
}

// Real customer reviews only. Every place that renders these hides itself
// when the list is empty, so leave an array empty rather than adding
// placeholder quotes.
export interface Testimonial {
  quote: string;
  name: string;
  town?: string;
}
