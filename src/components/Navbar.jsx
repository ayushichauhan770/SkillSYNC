import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import Logo from "./Logo";

const links = [
  ["#how", "How it works"],
  ["#features", "Features"],
  ["#roles", "Roles"],
  ["#benefits", "Benefits"],
];

export default function Navbar() {
  const { user } = useAuth();
  const [open, setOpen] = useState(false);

  return (
    <header className="nav">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <div className="container nav__inner">
        <Logo />
        <button
          type="button"
          className="icon-btn nav__toggle"
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
        <nav className={`nav__links${open ? " is-open" : ""}`} onClick={() => setOpen(false)}>
          {links.map(([href, label]) => (
            <a key={href} href={`/${href}`}>
              {label}
            </a>
          ))}
          {user ? (
            <Link to="/dashboard" className="btn btn--primary btn--sm">
              Dashboard
            </Link>
          ) : (
            <>
              <Link to="/login">Log in</Link>
              <Link to="/signup" className="btn btn--primary btn--sm">
                Get Started
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
