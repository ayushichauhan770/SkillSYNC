export default function SkillBadge({ children, tone = "neutral" }) {
  const toneClass = tone === "neutral" ? "" : ` badge--${tone}`;
  return <span className={`badge${toneClass}`}>{children}</span>;
}
