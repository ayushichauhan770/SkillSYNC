import { Link } from "react-router-dom";

export default function Button({
  children,
  variant = "primary",
  type = "button",
  to,
  onClick,
  disabled,
  full,
  size,
}) {
  const className = `btn btn--${variant}${full ? " btn--full" : ""}${size === "sm" ? " btn--sm" : ""}`;
  if (to) {
    return (
      <Link to={to} className={className}>
        {children}
      </Link>
    );
  }
  return (
    <button type={type} className={className} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  );
}
