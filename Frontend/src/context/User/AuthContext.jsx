import { createContext, useEffect, useState } from "react";
import axios from "axios";

export const AuthContext = createContext();

const URL = "http://localhost:8000/api/v1/user/profile";

export function AuthContextProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const getApiData = async () => {
    try {
      setLoading(true);
      setError(null);

      const res = await axios.get(URL, {
        withCredentials: true,
      });

      setUser(res.data.data.user);
    } catch (error) {
      setUser(null);
      setError(error.response?.data?.message || error.message);
      console.log("Error fetching User:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getApiData();
  }, []);

  return (
    <AuthContext.Provider value={{ user, setUser, getApiData }}>
      {children}
    </AuthContext.Provider>
  );
}
