import { createContext, useContext, useMemo, useState } from "react";
import * as authService from "../services/authService";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => authService.currentUser());

  const value = useMemo(
    () => ({
      user,
      signup(payload) {
        const result = authService.signup(payload);
        if (result.ok) setUser(result.user);
        return result;
      },
      login(payload) {
        const result = authService.login(payload);
        if (result.ok) setUser(result.user);
        return result;
      },
      logout() {
        authService.logout();
        setUser(null);
      },
      updateName(name) {
        const next = authService.updateName(user.email, name);
        setUser(next);
        return next;
      },
      changePassword(currentPassword, nextPassword) {
        return authService.changePassword(user.email, currentPassword, nextPassword);
      },
    }),
    [user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
}
