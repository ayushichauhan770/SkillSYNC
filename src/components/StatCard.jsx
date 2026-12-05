export default function StatCard({ label, value, hint }) {
  return (
    <article className="stat">
      <span>{label}</span>
      <strong>{value}</strong>
      {hint ? <em>{hint}</em> : null}
    </article>
  );
}
