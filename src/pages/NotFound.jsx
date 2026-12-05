import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import { usePageTitle } from "../hooks/useUi";

export default function NotFound() {
  usePageTitle("Page not found");
  return (
    <>
      <Navbar />
      <main className="container" style={{ padding: "80px 0" }}>
        <p className="eyebrow">404</p>
        <h1 className="display" style={{ fontSize: "3rem", margin: "10px 0" }}>
          This page is not part of SkillSync.
        </h1>
        <p className="muted">The link may be mistyped. The dashboard and the homepage are both available.</p>
        <div className="row" style={{ marginTop: 20 }}>
          <Link to="/" className="btn btn--primary">
            Back home
          </Link>
          <Link to="/dashboard" className="btn btn--secondary">
            Open dashboard
          </Link>
        </div>
      </main>
    </>
  );
}
