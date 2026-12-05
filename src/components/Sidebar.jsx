import { NavLink } from "react-router-dom";
import {
  FileText,
  LayoutDashboard,
  LogOut,
  Map,
  Target,
  TrendingUp,
  UserRound,
} from "lucide-react";
import Logo from "./Logo";

const items = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/resume", label: "Resume Analysis", icon: FileText },
  { to: "/gap", label: "Skill Gap Analysis", icon: Target },
  { to: "/roadmap", label: "Learning Roadmap", icon: Map },
  { to: "/progress", label: "Progress Tracking", icon: TrendingUp },
  { to: "/profile", label: "My Profile", icon: UserRound },
];

export default function Sidebar({ open, onNavigate, onLogout, roleTitle }) {
  return (
    <aside className={`sidebar${open ? " is-open" : ""}`}>
      <div style={{ padding: "6px 8px" }}>
        <Logo tone="light" />
      </div>
      <nav aria-label="Dashboard">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => `side-link${isActive ? " is-active" : ""}`}
              onClick={onNavigate}
            >
              <Icon size={18} />
              {item.label}
            </NavLink>
          );
        })}
        <button type="button" className="side-button" onClick={onLogout}>
          <LogOut size={18} />
          Logout
        </button>
      </nav>
      <div className="sidebar__role">
        <span>Target role</span>
        <strong>{roleTitle || "Not selected"}</strong>
      </div>
    </aside>
  );
}
