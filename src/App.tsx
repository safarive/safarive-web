import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { Header, Footer } from "./components/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import HowItWorks from "./pages/HowItWorks";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

const titles: Record<string, string> = { "/": "Safarive | Travel smarter. Explore further.", "/about": "About | Safarive", "/services": "Services | Safarive", "/how-it-works": "How it works | Safarive", "/contact": "Contact | Safarive" };

export default function App() {
  const { pathname } = useLocation();
  useEffect(() => { document.title = titles[pathname] ?? "Page not found | Safarive"; window.scrollTo(0, 0); }, [pathname]);
  return (<><Header /><main><Routes>
    <Route path="/" element={<Home />} /><Route path="/about" element={<About />} />
    <Route path="/services" element={<Services />} /><Route path="/how-it-works" element={<HowItWorks />} />
    <Route path="/contact" element={<Contact />} /><Route path="*" element={<NotFound />} />
  </Routes></main><Footer /></>);
}
