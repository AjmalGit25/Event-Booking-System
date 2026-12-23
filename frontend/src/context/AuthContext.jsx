import { useEffect, useState } from "react";
import api from "../api.js";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "./AuthContext.js";

export const AuthProvider = ({ children }) => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [userLoading, setUserLoading] = useState(true);

  useEffect(() => {
    const fetchMe = async () => {
      try {
        const res = await api.get("/users/me");
        setUser(res.data.user);
        console.log("Printing user from Auth:", res.data.user);
      } catch {
        setUser(null);
      } finally {
        setUserLoading(false);
      }
    };

    fetchMe();
  }, []);

  const logout = async () => {
    try {
      await api.post("/users/logout");
    } catch (error) {
      console.error("Logout failed", error);
    }
    navigate("/login");
  };

  return (
    <AuthContext.Provider value={{ user, setUser, userLoading, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
