export default function ProgressRing({ value, size = 148, caption = "match" }) {
  const stroke = 8;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const safe = Math.max(0, Math.min(100, value));
  const offset = circumference - (safe / 100) * circumference;

  return (
    <div className="ring" style={{ width: size, height: size }} aria-hidden="true">
      <svg width={size} height={size}>
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="#DDE0E5" strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#351C35"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
        <circle cx={size - stroke / 2} cy={size / 2} r={2.2} fill="#E5AD38" />
      </svg>
      <div className="ring__label">
        <strong>{safe}%</strong>
        <small>{caption}</small>
      </div>
    </div>
  );
}
