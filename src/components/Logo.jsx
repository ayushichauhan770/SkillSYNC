import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Logo({ tone = "dark" }) {
  const { user } = useAuth();
  const light = tone === "light";
  return (
    <Link to={user ? "/dashboard" : "/"} className={`brand brand--${tone}`} aria-label="SkillSync home">
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <rect
          x="1"
          y="1"
          width="30"
          height="30"
          rx="5"
          fill={light ? "rgba(232, 234, 237, 0.08)" : "#351C35"}
          stroke={light ? "rgba(232, 234, 237, 0.24)" : "none"}
          strokeWidth="1"
        />
        <path
          d="M8 18.5c2.8-5 6.2-7.5 10.2-7.5 2.4 0 4.3.9 5.8 2.4"
          fill="none"
          stroke="#E8EAED"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M24 13.5c-2.8 5-6.2 7.5-10.2 7.5-2.4 0-4.3-.9-5.8-2.4"
          fill="none"
          stroke={light ? "rgba(232, 234, 237, 0.52)" : "rgba(232, 234, 237, 0.65)"}
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="16" cy="16" r="1.9" fill="#E5AD38" />
      </svg>
      <span>SkillSync</span>
    </Link>
  );
}
