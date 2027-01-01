import { jsonLdFor } from "../lib/seo";

// Renders the JSON-LD blocks for a route (BreadcrumbList site-wide, plus
// Organization/SoftwareApplication on /, FAQPage on /switch and wherever `faq` is passed).
// `lang` selects the locale's copy and keeps the emitted URLs on the right
// locale prefix.
// `faq` (optional) is the page's own [question, answer] list, as on /pricing.
// `offers` (optional) are the LIVE plan offers from lib/harmonyPackages.js. Passed in
// rather than fetched here because this is a sync component and the fetch belongs
// to the page that already revalidates. Omitted → the committed copy is used.
export default function PageJsonLd({ route, lang = "en", offers = null, faq = null }) {
  return jsonLdFor(route, lang, { offers, faq }).map((data, i) => (
    <script
      key={i}
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  ));
}
