import { CTA, PageHero, Photo } from "../components/ui";

const blocks = [["Why we exist", "A great trip should not depend on a big budget or weeks of research."], ["The problem", "Prices, routes and ideas are scattered across many sites, so it is hard to know what a trip will really cost or whether it is within reach."], ["Our mission", "To help people plan smarter, affordable and memorable trips."], ["Our vision", "A global travel community where more people can explore, connect and experience places like a local."], ["Our approach", "Start with the budget, show estimates clearly, and be honest about what is available today and what is still being built."]];

export default function About() {
  return (<><PageHero title="Travel should start with what’s possible for you." text="Safarive is a travel technology startup building budget-first trip planning." />
    <div className="wrap section grid gap-12 lg:grid-cols-2"><div className="space-y-8">{blocks.map(([t, d]) => <section key={t}><h2 className="!text-2xl">{t}</h2><p className="mt-2">{d}</p></section>)}</div>
      <Photo id="1506905925346-21bda4d32df4" alt="Mountain peaks above the clouds" className="h-full min-h-[420px] w-full rounded-2xl" /></div><CTA /></>);
}
