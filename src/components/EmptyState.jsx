import Button from "./Button";

export default function EmptyState({ title, text, actionLabel, to, onClick, plain }) {
  return (
    <div className={plain ? "empty" : "card empty"}>
      <p className="section-label">Nothing here yet</p>
      <h3>{title}</h3>
      <p className="muted">{text}</p>
      {actionLabel ? (
        <div style={{ marginTop: 16 }}>
          <Button to={to} onClick={onClick}>
            {actionLabel}
          </Button>
        </div>
      ) : null}
    </div>
  );
}
