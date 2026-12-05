import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import AuthLayout from "../layouts/AuthLayout";
import { PasswordField, TextField } from "../components/Fields";
import Button from "../components/Button";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { usePageTitle } from "../hooks/useUi";
import { validateConfirm, validateEmail, validateName, validatePassword } from "../utils/validation";

export default function Signup() {
  const { user, signup } = useAuth();
  const { notify } = useToast();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [busy, setBusy] = useState(false);
  usePageTitle("Create account");

  if (user) return <Navigate to="/dashboard" replace />;

  function update(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: "" }));
    setFormError("");
  }

  function submit(event) {
    event.preventDefault();
    const next = {
      name: validateName(form.name),
      email: validateEmail(form.email),
      password: validatePassword(form.password),
      confirm: validateConfirm(form.password, form.confirm),
    };
    setErrors(next);
    if (Object.values(next).some(Boolean)) return;
    setBusy(true);
    window.setTimeout(() => {
      const result = signup(form);
      setBusy(false);
      if (!result.ok) {
        setFormError(result.error);
        notify({ type: "error", title: "Account not created", message: result.error });
        return;
      }
      notify({
        type: "success",
        title: "Account created in this browser",
        message: "Upload a resume next. Analysis will use a sample skill profile.",
      });
      navigate("/dashboard");
    }, 350);
  }

  return (
    <AuthLayout
      title="Create a workspace for your next role."
      lede="Signup stores your name and password locally so the rest of the demo can remember you."
    >
      <div className="auth-card">
        <p className="section-label">New student</p>
        <h2>Create account</h2>
        <p className="muted">This does not create a server account.</p>
        <form onSubmit={submit} noValidate>
          <TextField
            label="Full name"
            name="name"
            autoComplete="name"
            placeholder="Your name"
            value={form.name}
            error={errors.name}
            onChange={(event) => update("name", event.target.value)}
          />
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
            autoComplete="new-password"
            placeholder="8+ characters with a number"
            value={form.password}
            error={errors.password}
            onChange={(event) => update("password", event.target.value)}
          />
          <PasswordField
            label="Confirm password"
            name="confirm"
            autoComplete="new-password"
            placeholder="Repeat the password"
            value={form.confirm}
            error={errors.confirm}
            onChange={(event) => update("confirm", event.target.value)}
          />
          {formError ? <p className="field__error">{formError}</p> : null}
          <Button type="submit" full disabled={busy}>
            {busy ? "Saving…" : "Create account"}
          </Button>
        </form>
        <p className="muted" style={{ marginTop: 16 }}>
          Already registered here? <Link to="/login">Log in</Link>
        </p>
      </div>
    </AuthLayout>
  );
}
