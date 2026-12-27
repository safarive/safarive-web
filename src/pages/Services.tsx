import { Wallet, CalendarDays, Compass, BedDouble, Bus, UserPlus, Globe } from "lucide-react";
import { CTA, PageHero } from "../components/ui";

const services = [[Wallet, "Smart budget trip planning", "Plan around the amount you can actually spend."], [CalendarDays, "Personalized itinerary creation", "Day-by-day ideas matched to your interests and duration."], [Compass, "Destination discovery", "Explore places that suit your budget and travel style."], [BedDouble, "Accommodation discovery", "Ideas for hotels and hostels. Booking is not offered."], [Bus, "Transport recommendations", "Guidance on ways to get there and around. Ticketing is not offered."], [UserPlus, "Traveler connections", "Meet people with similar travel interests.", true], [Globe, "Travel community", "Share tips and local experiences worldwide.", true]] as const;

export default function Services() {
  return (<><PageHero title="Tools for planning within your means" text="Our V1 concepts focus on planning and discovery. Community features come later." />
    <div className="wrap section divide-y divide-mist">{services.map(([Icon, t, d, soon]) => <article key={t} className="grid gap-3 py-7 md:grid-cols-[3rem_1fr_1fr_8rem] md:items-center"><Icon className="text-sea" /><h2 className="!text-xl">{t}</h2><p>{d}</p><span className={`w-fit rounded-full px-3 py-1 text-sm font-semibold ${soon ? "bg-sun/30" : "bg-mist text-pine"}`}>{soon ? "Coming soon" : "V1 concept"}</span></article>)}</div><CTA /></>);
}
