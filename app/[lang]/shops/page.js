// For shops. Not the home page again: the hero, then the owner's worries as
// chips and one angle per worry, each answered with a real app screen
// (components/home/Angles.jsx), then the two packages, questions and the closing.

import "../../home.css";
import "../../angles.css";
import { Nav, Footer } from "../../../components/Chrome";
import Reveal from "../../../components/Reveal";
import LogoDefs from "../../../components/Logo";
import PageJsonLd from "../../../components/PageJsonLd";
import { AudienceRoot } from "../../../components/home/Audience";
import { Hero, Faq, Closing } from "../../../components/home/HomeSections";
import { Worries, Angles } from "../../../components/home/Angles";
import { href, languageAlternates } from "../../../lib/i18n";
import homeEn from "../../../content/copy/home.en";
import homeBn from "../../../content/copy/home.bn";
import anglesEn from "../../../content/copy/angles.en";
import anglesBn from "../../../content/copy/angles.bn";
import PackagesBand from "../../../components/harmony/PackagesBand";
import { harmonyCopy } from "../../../lib/harmonyPackages";

const COPY = { en: homeEn, bn: homeBn };
const ANGLES = { en: anglesEn, bn: anglesBn };
const ROUTE = "/shops";

export const revalidate = 300;

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const c = (COPY[lang] || COPY.en).shops;
  return {
    title: c.meta.title,
    description: c.meta.description,
    alternates: { canonical: href(lang, ROUTE), languages: languageAlternates(ROUTE) },
  };
}

export default async function ShopsPage({ params }) {
  const { lang } = await params;
  const c = COPY[lang] || COPY.en;
  const x = (ANGLES[lang] || ANGLES.en).shops;
  const L = p => href(lang, p);

  return (
    <AudienceRoot initial="shop" switchable={false}>
      <PageJsonLd route={ROUTE} lang={lang} />
      <Reveal />
      <LogoDefs mkId="mk" wmId="wm" />
      <Nav lang={lang} route={ROUTE} active="shops" style={{ position: "sticky", top: 0, zIndex: 60 }} />
      <Hero c={c} lang={lang} L={L} head={{ ...c.shops, under: harmonyCopy(lang).home.under }} />
      <Worries x={x} />
      <Angles x={x} />
      <PackagesBand lang={lang} />
      <Faq c={c} page="shop" />
      <Closing c={c} heading={c.shops.closing} />
      <Footer lang={lang} />
    </AudienceRoot>
  );
}
