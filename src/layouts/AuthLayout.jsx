import Logo from "../components/Logo";

export default function AuthLayout({ title, lede, children }) {
  return (
    <div className="auth">
      <aside className="auth__aside">
        <Logo tone="light" />
        <div>
          <p className="eyebrow eyebrow--light">Skill gap analyzer</p>
          <h1>{title}</h1>
          <p style={{ color: "rgba(232, 234, 237, 0.78)", maxWidth: 420 }}>{lede}</p>
        </div>
        <ul>
          <li>
            <span className="auth__bullet" aria-hidden="true" />
            Compare a sample skill profile with a real role definition.
          </li>
          <li>
            <span className="auth__bullet" aria-hidden="true" />
            See a weighted match score and the skills still missing.
          </li>
          <li>
            <span className="auth__bullet" aria-hidden="true" />
            Track a learning roadmap in this browser until the API is connected.
          </li>
        </ul>
      </aside>
      <section className="auth__panel">{children}</section>
    </div>
  );
}
