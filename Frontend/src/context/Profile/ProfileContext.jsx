import { createContext, useEffect, useState } from "react";
import axios from "axios";

export const ProfileContext = createContext();

const PROFILE_URL = `${import.meta.env.VITE_API_URL}/api/v1/user/profile`;

function ProfileContextProvider({ children }) {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const getApiData = async () => {
    try {
      setLoading(true);
      setError(null);

      const res = await axios.get(PROFILE_URL, {
        withCredentials: true,
      });

      setProfile(res.data.message.user);
    } catch (error) {
      if (error.response?.status === 401) {
        setProfile(null);
        setError(null);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getApiData();
  }, []);

  return (
    <ProfileContext.Provider
      value={{
        profile,
        setProfile,
        loading,
        error,
        getApiData,
      }}
    >
      {children}
    </ProfileContext.Provider>
  );
}

export default ProfileContextProvider;
