import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Link, NavLink as RLink } from "react-router-dom";
import Wordmark from "./Wordmark";

const links = [
  { label: "Coaching", to: "/coaching" },
  { label: "Music", to: "/music" },
  { label: "Events", to: "/events" },
  { label: "Story", to: "/about" },
  { label: "Studio · Soon", to: "/studio" },
];

const Logo = () => (
  <Link to="/" aria-label="Amadivine home">
    <Wordmark className="text-2xl tracking-wide" />
  </Link>
);

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const cls = ({ isActive }: { isActive: boolean }) =>
    `rounded-full px-4 py-1.5 text-sm transition-colors ${isActive ? "bg-sun text-aubergine" : "hover:bg-sun hover:text-aubergine"}`;
  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Logo />
        <div className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <RLink key={l.to} to={l.to} className={cls}>{l.label}</RLink>
          ))}
          <a href="/#book" className="ml-3 rounded-full bg-cream px-5 py-2 text-sm font-semibold text-aubergine hover:bg-sun-light">
            Book a lesson
          </a>
        </div>
        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <div className="space-y-1 border-t border-border px-5 py-4 md:hidden">
          {links.map((l) => (
            <RLink key={l.to} to={l.to} onClick={() => setOpen(false)} className="block py-2 display text-2xl">{l.label}</RLink>
          ))}
          <a href="/#book" onClick={() => setOpen(false)} className="block py-2 display text-2xl text-sun">Book a lesson</a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
