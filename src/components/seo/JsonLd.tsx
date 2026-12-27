/**
 * Renders structured data as one JSON-LD object. Several schemas are combined
 * into a single `@graph` with one top-level `@context`: some parsers (search
 * tools, browser extensions) expect an object, not an array, and crash on arrays.
 * `<` is escaped so content can never close the script tag.
 */
export function JsonLd({ data }: { data: object | object[] }) {
  const payload = Array.isArray(data)
    ? {
        "@context": "https://schema.org",
        "@graph": data.map((d) => {
          const { ["@context"]: _ctx, ...rest } = d as Record<string, unknown>;
          void _ctx;
          return rest;
        }),
      }
    : data;
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(payload).replace(/</g, "\\u003c") }} />;
}
