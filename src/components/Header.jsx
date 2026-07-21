import { NavLink } from "react-router-dom";
import { HeartPulse, Menu, X } from "lucide-react";
import { useState } from "react";
import { useApp } from "../context/AppContext.jsx";
import LanguageSwitcher from "./LanguageSwitcher.jsx";
import ThemeToggle from "./ThemeToggle.jsx";

export default function Header() {
  const { t } = useApp();
  const [open, setOpen] = useState(false);

  const links = [
    { to: "/", label: t.nav.home, end: true },
    { to: "/guides", label: t.nav.guides },
    { to: "/quiz", label: t.nav.quiz },
    { to: "/contacts", label: t.nav.contacts },
  ];

  return (
    <header className="ty-header">
      <div className="ty-header-inner">
        <NavLink to="/" className="ty-brand" onClick={() => setOpen(false)}>
          <HeartPulse size={22} className="ty-brand-icon" />
          <span>TezYordam</span>
        </NavLink>

        <nav className={`ty-nav ${open ? "ty-nav-open" : ""}`}>
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              className={({ isActive }) => "ty-nav-link" + (isActive ? " active" : "")}
              onClick={() => setOpen(false)}
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="ty-header-controls">
          <LanguageSwitcher />
          <ThemeToggle />
          <button className="ty-menu-btn" onClick={() => setOpen((o) => !o)} aria-label="menu">
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </header>
  );
}
