import { useState } from "react";
import { useNavigate } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import { PasswordField, SelectField, TextField } from "../components/Fields";
import Button from "../components/Button";
import Modal from "../components/Modal";
import SkillBadge from "../components/SkillBadge";
import { useAuth } from "../context/AuthContext";
import { useWorkspace } from "../context/WorkspaceContext";
import { useToast } from "../context/ToastContext";
import { usePageTitle } from "../hooks/useUi";
import { formatBytes, formatWhen, initials } from "../utils/format";
import { validateName, validatePassword } from "../utils/validation";

export default function Profile() {
  const { user, updateName, changePassword, logout } = useAuth();
  const { workspace, role, updateProfile, clearAnalysis } = useWorkspace();
  const { notify } = useToast();
  const navigate = useNavigate();
  const [profile, setProfile] = useState({
    name: user.name,
    college: workspace.profile.college,
    year: workspace.profile.year,
    branch: workspace.profile.branch,
  });
  const [profileError, setProfileError] = useState("");
  const [passwords, setPasswords] = useState({ current: "", next: "", confirm: "" });
  const [passwordErrors, setPasswordErrors] = useState({});
  const [confirmClear, setConfirmClear] = useState(false);
  usePageTitle("My Profile");

  function saveProfile(event) {
    event.preventDefault();
    const nameError = validateName(profile.name);
    setProfileError(nameError);
    if (nameError) return;
    updateName(profile.name);
    updateProfile({
      college: profile.college.trim(),
      year: profile.year,
      branch: profile.branch.trim(),
    });
    notify({ type: "success", title: "Profile saved", message: "Details were updated in this browser." });
  }

  function savePassword(event) {
    event.preventDefault();
    const nextErrors = {
      current: passwords.current ? "" : "Enter your current password.",
      next: validatePassword(passwords.next),
      confirm: passwords.next === passwords.confirm ? "" : "Passwords do not match.",
    };
    setPasswordErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean)) return;
    const result = changePassword(passwords.current, passwords.next);
    if (!result.ok) {
      setPasswordErrors((current) => ({ ...current, current: result.error }));
      notify({ type: "error", title: "Password not changed", message: result.error });
      return;
    }
    setPasswords({ current: "", next: "", confirm: "" });
    notify({ type: "success", title: "Password updated", message: "The new password is stored only for this demo account." });
  }

  return (
    <div className="stack">
      <PageHeader
        eyebrow="Account"
        title="Profile and workspace settings."
        text="Name, college details, and the password live with the simulated account on this device."
      />

      <section className="grid-2">
        <form className="card stack" onSubmit={saveProfile}>
          <div className="row">
            <span className="avatar avatar--lg">{initials(profile.name)}</span>
            <div>
              <h3>{user.name}</h3>
              <p className="muted">{user.email}</p>
            </div>
          </div>
          <TextField label="Student name" value={profile.name} error={profileError} onChange={(event) => setProfile({ ...profile, name: event.target.value })} />
          <TextField label="Email" value={user.email} readOnly />
          <TextField
            label="College"
            placeholder="Add your college"
            value={profile.college}
            onChange={(event) => setProfile({ ...profile, college: event.target.value })}
          />
          <SelectField label="Year" value={profile.year} onChange={(event) => setProfile({ ...profile, year: event.target.value })}>
            {["1st Year", "2nd Year", "3rd Year", "4th Year"].map((year) => (
              <option key={year}>{year}</option>
            ))}
          </SelectField>
          <TextField
            label="Branch"
            value={profile.branch}
            onChange={(event) => setProfile({ ...profile, branch: event.target.value })}
          />
          <Button type="submit">Save profile</Button>
        </form>

        <div className="stack">
          <article className="card stack">
            <p className="section-label">Workspace</p>
            <div>
              <span className="muted">Selected career role</span>
              <div style={{ marginTop: 6 }}>
                <SkillBadge tone={role ? "match" : "neutral"}>{role ? role.title : "Not selected"}</SkillBadge>
              </div>
            </div>
            <div>
              <span className="muted">Resume information</span>
              {workspace.resume ? (
                <p>
                  <strong>{workspace.resume.fileName}</strong>
                  <br />
                  <span className="muted">
                    {formatBytes(workspace.resume.fileSize)} · saved {formatWhen(workspace.resume.uploadedAt)}
                    {workspace.analysisReady ? " · sample profile attached" : ""}
                  </span>
                </p>
              ) : (
                <p className="muted">No resume metadata saved.</p>
              )}
            </div>
            <p className="muted">Account created {formatWhen(user.createdAt)}.</p>
            <div className="row">
              <Button to="/roles" variant="secondary" size="sm">
                Change role
              </Button>
              <Button to="/resume" variant="ghost" size="sm">
                Resume page
              </Button>
            </div>
          </article>

          <form className="card stack" onSubmit={savePassword}>
            <p className="section-label">Password</p>
            <h3>Account settings</h3>
            <PasswordField
              label="Current password"
              autoComplete="current-password"
              value={passwords.current}
              error={passwordErrors.current}
              onChange={(event) => setPasswords({ ...passwords, current: event.target.value })}
            />
            <PasswordField
              label="New password"
              autoComplete="new-password"
              value={passwords.next}
              error={passwordErrors.next}
              onChange={(event) => setPasswords({ ...passwords, next: event.target.value })}
            />
            <PasswordField
              label="Confirm new password"
              autoComplete="new-password"
              value={passwords.confirm}
              error={passwordErrors.confirm}
              onChange={(event) => setPasswords({ ...passwords, confirm: event.target.value })}
            />
            <Button type="submit" variant="secondary">
              Update password
            </Button>
          </form>
        </div>
      </section>

      <article className="card spread">
        <div>
          <h3>Clear analysis data</h3>
          <p className="muted">Removes the resume metadata, sample skills, role, and roadmap statuses. Your account stays.</p>
        </div>
        <div className="row">
          <Button variant="danger" onClick={() => setConfirmClear(true)}>
            Clear analysis
          </Button>
          <Button
            variant="ghost"
            onClick={() => {
              logout();
              navigate("/");
            }}
          >
            Log out
          </Button>
        </div>
      </article>

      <Modal
        open={confirmClear}
        title="Clear this workspace?"
        onClose={() => setConfirmClear(false)}
        actions={
          <>
            <Button variant="ghost" onClick={() => setConfirmClear(false)}>
              Cancel
            </Button>
            <Button
              variant="danger"
              onClick={() => {
                clearAnalysis();
                setConfirmClear(false);
                notify({ type: "info", title: "Workspace cleared", message: "Upload a resume again to attach a new sample profile." });
              }}
            >
              Clear data
            </Button>
          </>
        }
      >
        Role selection and roadmap progress for this account will be removed from browser storage.
      </Modal>
    </div>
  );
}
