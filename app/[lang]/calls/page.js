// Dakio Calls (DAKIO_CALLS_PREMIUM_PLAN.md cut 6): the hero with the call film,
// four angles answered by real app screens, the plans, questions and the close.
// Shown only while Business includes calls (lib/plans.js getCallsOffer);
// before that the page is not found, so the site never sells what a store
// cannot buy yet.

import "../../home.css";
import "../../pricing.css";
import "../../angles.css";
import "../../calls.css";
import { notFound } from "next/navigation";
import { Nav, Footer } from "../../../components/Chrome";
import Reveal from "../../../components/Reveal";
import LogoDefs from "../../../components/Logo";
import PageJsonLd from "../../../components/PageJsonLd";
import { AudienceRoot } from "../../../components/home/Audience";
import { Hero, Faq, Closing } from "../../../components/home/HomeSections";
import { Angles } from "../../../components/home/Angles";
import CallFilm from "../../../components/calls/CallFilm";
import { CallsPlans } from "../../../components/calls/CallsSections";
import { href, languageAlternates } from "../../../lib/i18n";
import { getCallsOffer } from "../../../lib/plans";
import { harmonyCopy } from "../../../lib/harmonyPackages";
import homeEn from "../../../content/copy/home.en";
import homeBn from "../../../content/copy/home.bn";
import callsEn from "../../../content/copy/calls.en";
import callsBn from "../../../content/copy/calls.bn";

const HOME = { en: homeEn, bn: homeBn };
const CALLS = { en: callsEn, bn: callsBn };
const ROUTE = "/calls";

export const revalidate = 300;

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const x = (CALLS[lang] || CALLS.en).meta;
  return {
    title: x.title,
    description: x.description,
    alternates: { canonical: href(lang, ROUTE), languages: languageAlternates(ROUTE) },
  };
}

export default async function CallsPage({ params }) {
  const { lang } = await params;
  const offer = await getCallsOffer(lang);
  if (!offer) notFound();
  const c = HOME[lang] || HOME.en;
  const x = CALLS[lang] || CALLS.en;
  const L = p => href(lang, p);
  const names = harmonyCopy(lang).pricing;
  const packages = { start: { name: names.startPlan.name, minutes: 0 }, business: { name: names.business.name, minutes: offer.minutes } };

  return (
    <AudienceRoot initial="shop" switchable={false}>
      <PageJsonLd route={ROUTE} lang={lang} />
      <Reveal />
      <LogoDefs mkId="mk" wmId="wm" />
      <Nav lang={lang} route={ROUTE} active="calls" style={{ position: "sticky", top: 0, zIndex: 60 }} />
      <Hero c={c} lang={lang} L={L} head={{ ...x.hero, under: harmonyCopy(lang).home.under }} stage={<CallFilm f={x.film} />} />
      <Angles x={x.angles} />
      <CallsPlans x={x.plans} offer={packages} L={L} />
      <Faq c={{ faq: x.faq }} />
      <Closing c={c} heading={x.closing} />
      <Footer lang={lang} />
    </AudienceRoot>
  );
}
