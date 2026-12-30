import { createContext, useEffect, useState } from "react";
import axios from "axios";

export const UserContext = createContext();

export function UserContextProvider({ children }) {
  const [user, setUser] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

const AUTH_URL = `${import.meta.env.VITE_API_URL}/api/v1/user/all-user`;

  async function getApiData() {
    try {
      setLoading(true);
      setError(null);

      const res = await axios.get(AUTH_URL, {
        withCredentials: true,
      });

      setUser(res.data.message.users);
    } catch (error) {
      setError(error.response?.data?.message || error.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getApiData();
  }, []);

  return (
    <UserContext.Provider value={{ user, setUser, loading, error }}>
      {children}
    </UserContext.Provider>
  );
}
