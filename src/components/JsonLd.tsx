/**
 * Renders a schema.org JSON-LD block. Server component — the payload ships in
 * the initial HTML so crawlers that don't execute JavaScript still see it.
 */
export default function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // Content is static and authored in-repo; the escape guards against a
      // literal "</script>" ever appearing in a description string.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
