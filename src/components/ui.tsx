import type { ReactNode } from "react";
import { Link } from "react-router-dom";

export const SIGNUP = "https://safarive.github.io/safarive-platform/#/signup";
export const LOGIN = "https://safarive.github.io/safarive-platform/#/login";
const styles = { sun: "bg-sun text-ink hover:brightness-105", pine: "bg-pine text-white hover:bg-sea", light: "border border-white/70 text-white hover:bg-white/10" };

export function Button({ to, children, variant = "sun" }: { to: string; children: ReactNode; variant?: keyof typeof styles }) {
  const cls = `inline-block rounded-full px-6 py-3 font-semibold transition ${styles[variant]}`;
  return to.startsWith("http") ? <a href={to} className={cls}>{children}</a> : <Link to={to} className={cls}>{children}</Link>;
}

export const img = (id: string, w = 900) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;

export function Photo({ id, alt, className = "", w }: { id: string; alt: string; className?: string; w?: number }) {
  return <img src={img(id, w)} alt={alt} loading="lazy" className={`bg-sea object-cover ${className}`} onError={(e) => (e.currentTarget.style.visibility = "hidden")} />;
}

export function PageHero({ title, text }: { title: string; text: string }) {
  return <section className="bg-pine text-white"><div className="wrap py-16 md:py-24"><h1 className="max-w-3xl text-4xl md:text-6xl">{title}</h1><p className="mt-5 max-w-2xl text-lg text-white/80">{text}</p></div></section>;
}

export function CTA() {
  return <section className="bg-sun"><div className="wrap section flex flex-col items-start justify-between gap-6 md:flex-row md:items-center"><div><h2>Where could your budget take you?</h2><p className="mt-2">Create your account and start with the number you have.</p></div><Button to={SIGNUP} variant="pine">Get Started</Button></div></section>;
}
