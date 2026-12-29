import { createContext, useContext, useState } from "react";
import { loginUser, googleLoginUser } from "../services/authServices";
import api from "../api/axios";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {

  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      try {
        return JSON.parse(storedUser);
      } catch {
        localStorage.removeItem("user");
      }
    }
    return null;
  });

  const [token, setToken] = useState(() => {
    return localStorage.getItem("token");
  });

  const completeSession = async (data, fallbackEmail = null) => {
    localStorage.setItem("token", data.token);
    setToken(data.token);

    let meData = null;
    try {
      const meRes = await api.get("/api/users/me", {
        headers: { Authorization: `Bearer ${data.token}` },
      });
      meData = meRes.data;
    } catch (e) {
      console.warn("Could not fetch /api/users/me:", e);
    }

    const loggedInUser = {
      username: data.username,
      role: data.role,
      userId: meData?.userId ?? data.userId ?? data.id ?? null,
      email: meData?.email ?? data.email ?? fallbackEmail,
      firstName: meData?.firstName ?? null,
      lastName: meData?.lastName ?? null,
      profilePhoto: meData?.profilePhoto ?? null,
      updatedAt: Date.now(),
    };

    localStorage.setItem("user", JSON.stringify(loggedInUser));
    setUser(loggedInUser);
    return data;
  };

  const login = async (email, password) => {
    const data = await loginUser(email, password);
    return completeSession(data, email);
  };

  const loginWithGoogle = async (idToken) => {
    const data = await googleLoginUser(idToken);
    return completeSession(data);
  };

  const refreshUser = async () => {
    if (!token) return;
    try {
      const meRes = await api.get("/api/users/me");
      if (meRes.data) {
        const d = meRes.data;
        const updated = {
          ...user,
          userId: d.userId ?? user?.userId,
          email: d.email ?? user?.email,
          firstName: d.firstName ?? user?.firstName,
          lastName: d.lastName ?? user?.lastName,
          username: `${d.firstName ?? ""} ${d.lastName ?? ""}`.trim() || d.email || user?.username,
          role: d.role ?? user?.role,
          department: d.department ?? user?.department,
          profilePhoto: d.profilePhoto ?? user?.profilePhoto,
          updatedAt: Date.now(),
        };
        localStorage.setItem("user", JSON.stringify(updated));
        setUser(updated);
        return updated;
      }
    } catch (e) {
      console.warn("Could not refresh user profile:", e);
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        login,
        loginWithGoogle,
        logout,
        refreshUser,
        isAuthenticated: !!token,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return context;
};
