import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Button, LOGIN, SIGNUP } from "./ui";

const links = [["/", "Home"], ["/about", "About"], ["/services", "Services"], ["/how-it-works", "How it works"], ["/contact", "Contact"]];
const Logo = () => (
  <Link to="/" className="flex items-center gap-2 font-display text-2xl font-bold">
    <img
      src={`${import.meta.env.BASE_URL}favicon.svg`}
      alt="Safarive"
      className="h-9 w-9 object-contain"
    />
    Safarive
  </Link>
);

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-20 border-b border-mist bg-white">
      <div className="wrap flex h-[72px] items-center justify-between">
        <Logo />
        <button className="p-2 lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="nav" aria-label="Toggle menu">{open ? <X /> : <Menu />}</button>
        <nav id="nav" className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-[72px] flex-col gap-4 border-b border-mist bg-white p-5 lg:static lg:flex lg:flex-row lg:items-center lg:gap-7 lg:border-0 lg:p-0`}>
          {links.map(([to, label]) => <NavLink key={to} to={to} onClick={() => setOpen(false)} className={({ isActive }) => isActive ? "font-semibold text-sea underline underline-offset-8" : "hover:text-sea"}>{label}</NavLink>)}
          <a href={LOGIN} className="font-semibold">Login</a>
          <Button to={SIGNUP} variant="pine">Get Started</Button>
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="wrap grid gap-10 py-14 md:grid-cols-3">
        <div><Logo /><p className="mt-3 text-white/70">Travel smarter. Explore further.</p></div>
        <nav aria-label="Footer" className="flex flex-col gap-2">{links.map(([to, l]) => <Link key={to} to={to} className="hover:text-sun">{l}</Link>)}</nav>
        <div className="flex flex-col gap-2"><a href="mailto:hello@safarive.com" className="hover:text-sun">hello@safarive.com</a><a href={LOGIN} className="hover:text-sun">Login</a><a href={SIGNUP} className="hover:text-sun">Get Started</a></div>
      </div>
      <p className="wrap border-t border-white/10 py-5 text-sm text-white/60">© {new Date().getFullYear()} Safarive</p>
    </footer>
  );
}
