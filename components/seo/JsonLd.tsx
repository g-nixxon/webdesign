// Structured data rendered straight into the server HTML. A plain <script>
// tag (rather than next/script) puts it in the initial HTML, where crawlers
// that don't run JavaScript, including most AI answer engines, can read it.
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // Escape "<" so content can never close the script tag early.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, '\\u003c'),
      }}
    />
  );
}
