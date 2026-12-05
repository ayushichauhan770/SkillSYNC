import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import AuthLayout from "../layouts/AuthLayout";
import { PasswordField, TextField } from "../components/Fields";
import Button from "../components/Button";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { usePageTitle } from "../hooks/useUi";
import { validateEmail, validatePassword } from "../utils/validation";
import { DEMO_ACCOUNT } from "../data/sampleProfile";
import { ensureDemoUser } from "../services/authService";
import { seedDemoIfEmpty } from "../services/workspaceService";

export default function Login() {
  const { user, login } = useAuth();
  const { notify } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: "", password: "", remember: true });
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [busy, setBusy] = useState(false);
  usePageTitle("Log in");

  if (user) return <Navigate to="/dashboard" replace />;

  function update(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: "" }));
    setFormError("");
  }

  function enterDemo() {
    ensureDemoUser();
    seedDemoIfEmpty(DEMO_ACCOUNT.email);
    const result = login({
      email: DEMO_ACCOUNT.email,
      password: DEMO_ACCOUNT.password,
      remember: true,
    });
    if (!result.ok) {
      notify({ type: "error", title: "Demo login failed", message: result.error });
      return;
    }
    notify({
      type: "success",
      title: "Demo workspace ready",
      message: "Sample analysis for Ananya Sharma is stored in this browser.",
    });
    navigate("/dashboard");
  }

  function submit(event) {
    event.preventDefault();
    const next = {
      email: validateEmail(form.email),
      password: validatePassword(form.password),
    };
    setErrors(next);
    if (next.email || next.password) return;
    setBusy(true);
    window.setTimeout(() => {
      const result = login({
        email: form.email,
        password: form.password,
        remember: form.remember,
      });
      setBusy(false);
      if (!result.ok) {
        setFormError(result.error);
        notify({ type: "error", title: "Could not log in", message: result.error });
        return;
      }
      notify({ type: "success", title: "Welcome back", message: "This session is stored in the browser only." });
      navigate(location.state?.from || "/dashboard");
    }, 350);
  }

  return (
    <AuthLayout
      title="Return to your skill workspace."
      lede="Log in to the account saved in this browser. SkillSync does not contact a server."
    >
      <div className="auth-card">
        <p className="section-label">Account</p>
        <h2>Log in</h2>
        <p className="muted">Use the email and password you created on this device.</p>
        <form onSubmit={submit} noValidate>
          <TextField
            label="Email"
            type="email"
            name="email"
            autoComplete="email"
            placeholder="you@college.edu"
            value={form.email}
            error={errors.email}
            onChange={(event) => update("email", event.target.value)}
          />
          <PasswordField
            label="Password"
            name="password"
            autoComplete="current-password"
            placeholder="At least 8 characters"
            value={form.password}
            error={errors.password}
            onChange={(event) => update("password", event.target.value)}
          />
          <label className="check">
            <input
              type="checkbox"
              checked={form.remember}
              onChange={(event) => update("remember", event.target.checked)}
            />
            Remember me on this browser
          </label>
          {formError ? <p className="field__error">{formError}</p> : null}
          <Button type="submit" full disabled={busy}>
            {busy ? "Checking…" : "Login"}
          </Button>
        </form>
        <p className="muted" style={{ marginTop: 16 }}>
          New to SkillSync? <Link to="/signup">Create an account</Link>
        </p>
        <div className="demo-box">
          <p className="muted">
            Reviewer shortcut: <code>{DEMO_ACCOUNT.email}</code> · <code>{DEMO_ACCOUNT.password}</code>
          </p>
          <Button variant="secondary" full onClick={enterDemo}>
            Enter demo workspace
          </Button>
        </div>
      </div>
    </AuthLayout>
  );
}
