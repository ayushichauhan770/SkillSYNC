import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { getRole } from "../data/roles";
import { createEmptyWorkspace } from "../data/sampleProfile";
import { saveWorkspace, loadWorkspace } from "../services/workspaceService";
import { buildGap, buildRoadmap, progressFrom } from "../utils/analysis";
import { useAuth } from "./AuthContext";

const WorkspaceContext = createContext(null);

const loggedOut = {
  workspace: createEmptyWorkspace(),
  role: null,
  gap: null,
  roadmap: [],
  progress: progressFrom([], {}),
  ready: false,
  setResumeMeta() {},
  completeAnalysis() {},
  clearAnalysis() {},
  selectRole() {},
  setStatus() {},
  updateProfile() {},
};

function withActivity(workspace, text) {
  return {
    ...workspace,
    activity: [{ id: crypto.randomUUID(), text, at: Date.now() }, ...workspace.activity].slice(0, 12),
  };
}

function WorkspaceSession({ user, children }) {
  const [workspace, setWorkspace] = useState(() => loadWorkspace(user.email));

  useEffect(() => {
    saveWorkspace(user.email, workspace);
  }, [user.email, workspace]);

  const role = getRole(workspace.selectedRoleId);
  const gap = role && workspace.analysisReady ? buildGap(workspace.detectedSkills, role) : null;
  const roadmap = gap ? buildRoadmap(gap.missing) : [];
  const progress = progressFrom(roadmap, workspace.statuses);

  const value = useMemo(
    () => ({
      workspace,
      role,
      gap,
      roadmap,
      progress,
      ready: true,
      setResumeMeta(resume) {
        setWorkspace((current) => ({ ...current, resume }));
      },
      completeAnalysis({ resume, detectedSkills }) {
        setWorkspace((current) =>
          withActivity(
            {
              ...current,
              resume,
              analysisReady: true,
              detectedSkills,
            },
            `Attached the sample skill profile for ${resume.fileName}`
          )
        );
      },
      clearAnalysis() {
        setWorkspace((current) => ({
          ...createEmptyWorkspace(),
          profile: current.profile,
          activity: [
            {
              id: crypto.randomUUID(),
              text: "Cleared resume and sample analysis from this browser",
              at: Date.now(),
            },
          ],
        }));
      },
      selectRole(roleId) {
        const nextRole = getRole(roleId);
        setWorkspace((current) =>
          withActivity(
            { ...current, selectedRoleId: roleId },
            `Selected ${nextRole ? nextRole.title : "a role"}`
          )
        );
      },
      setStatus(skillName, status) {
        setWorkspace((current) => {
          const previous = current.statuses[skillName] || "Not Started";
          if (previous === status) return current;
          return withActivity(
            { ...current, statuses: { ...current.statuses, [skillName]: status } },
            `Marked ${skillName} as ${status}`
          );
        });
      },
      updateProfile(profile) {
        setWorkspace((current) => ({
          ...current,
          profile: { ...current.profile, ...profile },
        }));
      },
    }),
    [workspace, role, gap, roadmap, progress]
  );

  return <WorkspaceContext.Provider value={value}>{children}</WorkspaceContext.Provider>;
}

export function WorkspaceProvider({ children }) {
  const { user } = useAuth();
  if (!user) {
    return <WorkspaceContext.Provider value={loggedOut}>{children}</WorkspaceContext.Provider>;
  }
  return (
    <WorkspaceSession key={user.email} user={user}>
      {children}
    </WorkspaceSession>
  );
}

export function useWorkspace() {
  const context = useContext(WorkspaceContext);
  if (!context) throw new Error("useWorkspace must be used within WorkspaceProvider");
  return context;
}
