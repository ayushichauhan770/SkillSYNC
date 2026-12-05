export default function PageHeader({ eyebrow, title, text, actions }) {
  return (
    <header className="page-head">
      <div>
        {eyebrow ? <p className="section-label">{eyebrow}</p> : null}
        <h2>{title}</h2>
        {text ? <p className="muted">{text}</p> : null}
      </div>
      {actions ? <div className="row">{actions}</div> : null}
    </header>
  );
}
