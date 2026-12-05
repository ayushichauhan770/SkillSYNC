import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

export function TextField({ label, error, ...props }) {
  return (
    <label className="field">
      <span>{label}</span>
      <input className={error ? "is-invalid" : ""} {...props} />
      {error ? <small className="field__error">{error}</small> : null}
    </label>
  );
}

export function PasswordField({ label, error, autoComplete = "current-password", ...props }) {
  const [visible, setVisible] = useState(false);
  return (
    <label className="field">
      <span>{label}</span>
      <div className={`field__control${error ? " is-invalid" : ""}`}>
        <input type={visible ? "text" : "password"} autoComplete={autoComplete} {...props} />
        <button
          type="button"
          className="field__toggle"
          aria-label={visible ? "Hide password" : "Show password"}
          onClick={() => setVisible((value) => !value)}
        >
          {visible ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </div>
      {error ? <small className="field__error">{error}</small> : null}
    </label>
  );
}

export function SelectField({ label, error, children, ...props }) {
  return (
    <label className="field">
      <span>{label}</span>
      <select {...props}>{children}</select>
      {error ? <small className="field__error">{error}</small> : null}
    </label>
  );
}
