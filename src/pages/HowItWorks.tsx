import { CTA, PageHero } from "../components/ui";

export const steps = [["Enter your travel budget", "Tell us the total you have available for the trip."], ["Choose duration and preferences", "Set how long you have and what you enjoy."], ["Discover destinations", "See places that could suit your budget."], ["Explore itineraries", "Look through personalized day-by-day ideas."], ["Review estimated expenses", "Check likely costs. Estimates can differ from real prices."], ["Prepare for your journey", "Organize your plan and get ready to go."]];

export default function HowItWorks() {
  return (<><PageHero title="From a budget to a plan in six steps" text="This is the experience we are planning for the Safarive platform." />
    <ol className="wrap section max-w-3xl">{steps.map(([t, d], i) => <li key={t} className="relative border-l-2 border-dashed border-sea pb-10 pl-10 last:border-transparent"><span className="absolute -left-5 top-0 grid h-10 w-10 place-items-center rounded-full bg-pine font-bold text-white">{i + 1}</span><h2 className="!text-2xl">{t}</h2><p className="mt-2">{d}</p></li>)}</ol><CTA /></>);
}
