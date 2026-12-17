
import { createContext, useContext, useEffect, useState } from "react";
import api from "../services/api";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("studyflow_token");
    const savedUser = localStorage.getItem("studyflow_user");

    if (token && savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch {
        localStorage.removeItem("studyflow_token");
        localStorage.removeItem("studyflow_user");
      }
    }

    setLoading(false);
  }, []);

  const login = async (email, password) => {
    const response = await api.post("/auth/login", {
      email,
      password,
    });

    const { token, user: loggedInUser } = response.data;

    localStorage.setItem("studyflow_token", token);
    localStorage.setItem("studyflow_user", JSON.stringify(loggedInUser));
    setUser(loggedInUser);

    return response.data;
  };

  const register = async (name, email, password) => {
    const response = await api.post("/auth/register", {
      name,
      email,
      password,
    });

    const { token, user: registeredUser } = response.data;

    localStorage.setItem("studyflow_token", token);
    localStorage.setItem("studyflow_user", JSON.stringify(registeredUser));
    setUser(registeredUser);

    return response.data;
  };

  const logout = () => {
    localStorage.removeItem("studyflow_token");
    localStorage.removeItem("studyflow_user");
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated: Boolean(user),
        login,
        register,
        logout,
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
