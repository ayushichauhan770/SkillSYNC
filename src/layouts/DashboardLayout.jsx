import { useMemo, useState } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";
import Sidebar from "../components/Sidebar";
import Modal from "../components/Modal";
import Button from "../components/Button";
import { useAuth } from "../context/AuthContext";
import { useWorkspace } from "../context/WorkspaceContext";
import { initials } from "../utils/format";
import { sessionStore } from "../services/storage";
import { useMediaQuery } from "../hooks/useUi";

const titles = {
  "/dashboard": "Dashboard",
  "/resume": "Resume Analysis",
  "/roles": "Career Roles",
  "/gap": "Skill Gap Analysis",
  "/roadmap": "Learning Roadmap",
  "/progress": "Progress Tracking",
  "/profile": "My Profile",
};

export default function DashboardLayout() {
  const { user, logout } = useAuth();
  const { role } = useWorkspace();
  const location = useLocation();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [showBanner, setShowBanner] = useState(() => sessionStore.get("skillsync.banner") !== "hidden");
  const isDesktop = useMediaQuery("(min-width: 961px)");
  const drawerOpen = open && !isDesktop;

  const title = useMemo(() => titles[location.pathname] || "SkillSync", [location.pathname]);

  function hideBanner() {
    sessionStore.set("skillsync.banner", "hidden");
    setShowBanner(false);
  }

  function confirmLogout() {
    logout();
    navigate("/");
  }

  return (
    <div className="shell">
      <Sidebar
        open={drawerOpen}
        roleTitle={role?.title}
        onNavigate={() => setOpen(false)}
        onLogout={() => setConfirming(true)}
      />
      {drawerOpen ? <button type="button" className="shell__scrim" aria-label="Close menu" onClick={() => setOpen(false)} /> : null}
      <div className="shell__main">
        <header className="topbar">
          <button type="button" className="icon-btn menu-btn" aria-label="Open navigation" onClick={() => setOpen(true)}>
            <Menu size={18} />
          </button>
          <h1>{title}</h1>
          <button type="button" className="userchip" onClick={() => navigate("/profile")}>
            <span className="avatar">{initials(user?.name)}</span>
            <span>
              {user?.name}
              <small>View profile</small>
            </span>
          </button>
        </header>
        {showBanner ? (
          <div className="banner">
            <p>
              <strong>Browser demo. </strong>
              Accounts and results stay in this browser. Uploaded PDFs are not parsed — analysis uses a sample skill profile until the API is connected.
            </p>
            <button type="button" aria-label="Dismiss demo notice" onClick={hideBanner}>
              <X size={16} />
            </button>
          </div>
        ) : null}
        <div className="shell__content">
          <Outlet />
        </div>
      </div>
      <Modal
        open={confirming}
        title="Log out of SkillSync?"
        onClose={() => setConfirming(false)}
        actions={
          <>
            <Button variant="ghost" onClick={() => setConfirming(false)}>
              Stay
            </Button>
            <Button onClick={confirmLogout}>Log out</Button>
          </>
        }
      >
        Your demo workspace remains in this browser and will be here the next time you log in on this device.
      </Modal>
    </div>
  );
}
