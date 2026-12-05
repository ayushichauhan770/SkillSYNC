import { ArrowRight, BookOpen, Check, FileSearch, Map, PieChart, ShieldCheck, Target, Upload } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import ProgressRing from "../components/ProgressRing";
import { roles } from "../data/roles";
import { useAuth } from "../context/AuthContext";
import { usePageTitle } from "../hooks/useUi";

const steps = [
  {
    num: "01",
    title: "Upload your resume",
    text: "Add a text-based PDF. In this demo the file is checked, then a sample CSE skill profile is attached in the browser.",
    icon: Upload,
  },
  {
    num: "02",
    title: "Analyze your skills",
    text: "Choose Java Backend, Frontend, or Data Analyst. SkillSync weighs what you already have against what the role expects.",
    icon: Target,
  },
  {
    num: "03",
    title: "Build your learning roadmap",
    text: "Missing skills become a priority list with a resource link and a status you can update as you study.",
    icon: Map,
  },
];

const features = [
  {
    icon: FileSearch,
    title: "Resume checkpoint",
    text: "Drag in a PDF, confirm the file, and keep the name and size with your workspace.",
  },
  {
    icon: Target,
    title: "Weighted role match",
    text: "Each required skill carries a weight, so the match score reflects what matters for the role.",
  },
  {
    icon: PieChart,
    title: "Gap visuals",
    text: "Rings, doughnuts, and bar charts separate detected skills from skills the resume profile does not include.",
  },
  {
    icon: Map,
    title: "Learning roadmap",
    text: "High-weight gaps come first, each with a public resource and a status you control.",
  },
  {
    icon: BookOpen,
    title: "Progress that moves",
    text: "Mark a skill in progress or completed and the completion percentage updates immediately.",
  },
  {
    icon: ShieldCheck,
    title: "Ready for an API",
    text: "Auth, storage, and analysis sit behind service modules so Express routes can replace the demo later.",
  },
];

const benefits = [
  ["Know the number", "A single match percentage shows how close the sample profile is to the role you want."],
  ["Study the right gap", "Time goes to missing, high-weight skills instead of repeating what you already listed."],
  ["Keep one workspace", "Role, roadmap status, and profile details stay together for the next session on this browser."],
  ["Prepare for placements", "Built around three technical roles a CSE student is likely to target."],
];

const previewSkills = [
  ["Java", 74, true],
  ["Spring Boot", 0, false],
  ["SQL", 66, true],
  ["Docker", 0, false],
];

export default function Landing() {
  const { user } = useAuth();
  usePageTitle("");
  const start = user ? "/dashboard" : "/signup";

  return (
    <>
      <Navbar />
      <main id="main">
        <section className="hero">
          <div className="container hero__grid">
            <div>
              <p className="eyebrow">B.Tech CSE · Career readiness</p>
              <h1>
                Discover Your Skills. <em>Bridge Your Gaps.</em> Build Your Future.
              </h1>
              <p className="hero__lead">
                SkillSync helps students see how the skills on a resume compare with a technical role. Check the match, study the gaps, and follow a roadmap you can actually track.
              </p>
              <div className="hero__actions">
                <Link to={start} className="btn btn--primary">
                  Get Started <ArrowRight size={18} />
                </Link>
                <a href="#features" className="btn btn--secondary">
                  Explore Features
                </a>
              </div>
              <p className="hero__fine">Frontend demo · sample analysis is stored in your browser, not sent to a server.</p>
            </div>
            <div className="preview" aria-hidden="true">
              <div className="preview__bar">
                <span />
                <span />
                <span />
                <em>Sample preview</em>
              </div>
              <div className="preview__body">
                <div className="preview__score">
                  <ProgressRing value={50} size={116} caption="match" />
                  <div>
                    <strong>Java Backend Developer</strong>
                    <p className="muted">Weighted skill match from a sample profile. Java, SQL, REST, and Git are detected. Spring Boot is still open.</p>
                  </div>
                </div>
                <ul className="preview__skills">
                  {previewSkills.map(([name, level, found]) => (
                    <li key={name}>
                      <span>{name}</span>
                      <div className={found ? "meter" : "meter meter--ink"}>
                        <span style={{ width: `${found ? level : 18}%` }} />
                      </div>
                      <span className={`preview__status${found ? " is-found" : ""}`}>{found ? "Detected" : "Missing"}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="band" aria-label="Product facts">
          <article>
            <strong>3</strong>
            <span className="muted">Technical roles</span>
          </article>
          <article>
            <strong>Weighted</strong>
            <span className="muted">Match score</span>
          </article>
          <article>
            <strong>Tracked</strong>
            <span className="muted">Learning statuses</span>
          </article>
        </section>

        <section className="section section--dark" id="how">
          <div className="container">
            <div className="section__head">
              <p className="eyebrow eyebrow--light">How it works</p>
              <h2>Three calm steps from resume to roadmap.</h2>
              <p className="muted">The flow is the same one you will use inside the dashboard. Nothing here is a dead end.</p>
            </div>
            <div className="steps">
              {steps.map((step) => {
                const Icon = step.icon;
                return (
                  <article key={step.num} className="step">
                    <div className="spread">
                      <span className="step__num">{step.num}</span>
                      <Icon size={18} color="rgba(232, 234, 237, 0.72)" />
                    </div>
                    <h3>{step.title}</h3>
                    <p className="muted">{step.text}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="section" id="features">
          <div className="container">
            <div className="section__head">
              <p className="eyebrow">Features</p>
              <h2>A focused studio for skill gaps, not a crowded tracker.</h2>
            </div>
            <div className="feature-grid">
              {features.map((feature) => {
                const Icon = feature.icon;
                return (
                  <article key={feature.title} className="feature">
                    <div className="icon-blob">
                      <Icon size={18} />
                    </div>
                    <h3>{feature.title}</h3>
                    <p className="muted">{feature.text}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="section" id="roles" style={{ paddingTop: 0 }}>
          <div className="container">
            <div className="section__head">
              <p className="eyebrow">Supported roles</p>
              <h2>Start with the three roles this release understands.</h2>
            </div>
            <div className="grid-3">
              {roles.map((role) => (
                <article key={role.id} className="role-card">
                  <p className="section-label">{role.focus}</p>
                  <h3>{role.title}</h3>
                  <p>{role.summary}</p>
                  <div className="chip-row">
                    {role.skills.slice(0, 4).map((skill) => (
                      <span key={skill.name} className="badge">
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="benefits" style={{ paddingTop: 0 }}>
          <div className="container benefits">
            <div>
              <p className="eyebrow">Why students use it</p>
              <h2>See readiness clearly before the placement season gets loud.</h2>
              <p className="muted" style={{ marginTop: 12 }}>
                SkillSync is a B.Tech CSE project: a premium workspace for comparing skills, choosing a role, and keeping a study plan honest.
              </p>
              <Link to={start} className="btn btn--primary" style={{ marginTop: 22 }}>
                Get Started
              </Link>
            </div>
            <div>
              {benefits.map(([title, text]) => (
                <article key={title} className="benefit">
                  <span className="icon-blob" style={{ margin: 0 }}>
                    <Check size={16} />
                  </span>
                  <div>
                    <strong>{title}</strong>
                    <p className="muted">{text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <footer className="footer">
        <div className="container footer__grid">
          <div>
            <h2>SkillSync</h2>
            <p style={{ marginTop: 10, maxWidth: 320, color: "rgba(245,246,247,0.78)" }}>
              A skill gap analyzer for students who want a clear view of career readiness.
            </p>
          </div>
          <div>
            <strong>Product</strong>
            <ul>
              <li><a href="#how">How it works</a></li>
              <li><a href="#features">Features</a></li>
              <li><a href="#roles">Roles</a></li>
            </ul>
          </div>
          <div>
            <strong>Account</strong>
            <ul>
              <li><Link to="/login">Log in</Link></li>
              <li><Link to="/signup">Create account</Link></li>
              <li><Link to="/dashboard">Dashboard</Link></li>
            </ul>
          </div>
          <div>
            <strong>Project</strong>
            <ul>
              <li>B.Tech CSE</li>
              <li>Skill Gap Analyzer</li>
              <li>Frontend demo</li>
            </ul>
          </div>
        </div>
        <div className="container footer__base">
          <span>SkillSync · Ice silver, aubergine, and marigold.</span>
          <span>Sample data only. No resume text leaves this browser.</span>
        </div>
      </footer>
    </>
  );
}
