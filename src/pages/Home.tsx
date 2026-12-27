import { Wallet, Map, Compass, Users } from "lucide-react";
import BudgetPlanner from "../components/BudgetPlanner";
import { Button, CTA, Photo, SIGNUP, img } from "../components/ui";
import { steps } from "./HowItWorks";

const features = [[Wallet, "Budget comes first", "Start with what you can spend, then see what fits."], [Map, "Itineraries around you", "Shape days by your pace, interests and trip length."], [Compass, "Discover more places", "Find destinations you may not have thought to search."]] as const;
const places = [["Bali, Indonesia", "Beaches, temples and rice terraces", "1537996194471-e657df975ab4"], ["Kyoto, Japan", "Old streets, shrines and gardens", "1493976040374-85c8e12f0c0e"], ["Agra, India", "The Taj Mahal and Mughal history", "1524492412937-b28074a5d7da"]];

export default function Home() {
  return (<>
    <section className="bg-pine bg-cover bg-center text-white" style={{ backgroundImage: `linear-gradient(rgba(10,35,38,.65),rgba(10,35,38,.65)),url(${img("1469854523086-cc02fe5d8800", 1800)})` }}>
      <div className="wrap grid items-center gap-12 py-16 md:py-24 lg:grid-cols-[1.4fr_1fr]">
        <div><h1 className="text-5xl leading-[1.05] md:text-7xl">Your next adventure starts with the right plan.</h1>
          <p className="mt-6 max-w-xl text-lg">Discover destinations, plan smarter itineraries and make every travel budget go further with Safarive.</p>
          <div className="mt-8 flex flex-wrap gap-3"><Button to={SIGNUP}>Start Planning</Button><Button to="/services" variant="light">Explore Safarive</Button></div></div>
        <BudgetPlanner />
      </div>
    </section>
    <section className="wrap section"><h2 className="max-w-2xl">Ask what your budget can do, before you pick a place.</h2>
      <div className="mt-10 grid gap-8 md:grid-cols-3">{features.map(([Icon, t, d]) => <div key={t} className="border-t-2 border-pine pt-5"><Icon className="mb-3 text-sea" /><h3>{t}</h3><p className="mt-2">{d}</p></div>)}</div></section>
    <section className="bg-mist"><div className="wrap section"><h2>How Safarive will work</h2>
      <ol className="mt-8 grid list-inside list-decimal gap-4 md:grid-cols-3">{steps.map(([t]) => <li key={t} className="rounded-xl bg-white p-5 font-semibold">{t}</li>)}</ol>
      <div className="mt-8"><Button to="/how-it-works" variant="pine">See each step</Button></div></div></section>
    <section className="wrap section"><h2>Places to dream about</h2><p className="mt-2">Inspiration for your next plan.</p>
      <div className="mt-8 grid gap-6 md:grid-cols-3">{places.map(([n, d, id]) => <article key={n}><Photo id={id} alt={n} className="aspect-[4/5] w-full rounded-2xl" /><h3 className="mt-4">{n}</h3><p>{d}</p></article>)}</div></section>
    <section className="bg-pine text-white"><div className="wrap section grid items-center gap-10 md:grid-cols-2">
      <div><h2>Plan with fewer surprises</h2><ul className="mt-5 list-disc space-y-2 pl-5"><li>See estimated costs before you commit.</li><li>Compare ideas against one budget.</li><li>Keep your plan and priorities together.</li></ul></div>
      <div className="border-l-4 border-sun pl-6"><Users className="text-sun" /><h3 className="mt-3">Traveler community, coming soon</h3><p className="mt-2 text-white/80">We plan to help travelers with similar interests connect and share local knowledge.</p></div></div></section>
    <CTA />
  </>);
}
