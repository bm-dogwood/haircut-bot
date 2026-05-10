import type { SEOConfig } from "@/lib/seo";

interface SEOHeadProps {
  config: SEOConfig;
}

/**
 * Injects JSON-LD schema markup into the page.
 * Used by every SEO content page.
 */
export default function SEOSchema({ config }: SEOHeadProps) {
  return (
    <>
      {config.schema.map((schemaObj, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaObj) }}
        />
      ))}
    </>
  );
}
