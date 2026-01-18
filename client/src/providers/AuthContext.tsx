import {createContext, ReactNode, useContext, useEffect, useState} from "react";
import {axiosInstance} from "@/lib/axios";

interface AuthContextType {
  userId: string | null;
  setAuthData: (userId: string) => void;
  clearAuthData: () => void;
  refreshAuth: () => void;
  isAuthLoaded: boolean;
}

const AuthContext = createContext<AuthContextType>({
  userId: null,
  setAuthData: () => {
  },
  clearAuthData: () => {
  },
  refreshAuth: () => {
  },
  isAuthLoaded: false,
});

interface AuthProviderProps {
  children: ReactNode;
}

// AuthContext.tsx
export const AuthProvider = ({children}: AuthProviderProps) => {
  const [userId, setUserId] = useState<string | null>(null);
  const [isAuthLoaded, setIsAuthLoaded] = useState(false);

  const fetchUser = async () => {
    try {
      const response = await axiosInstance.get('/auth/me', {withCredentials: true});
      setUserId(response.data.id);
    } catch (error) {
      setUserId(null);
    } finally {
      setIsAuthLoaded(true);
    }
  };

  // Add this function to expose manual refresh
  const refreshAuth = () => {
    fetchUser();
  };

  useEffect(() => {
    fetchUser();
  }, []);

  // Update context value to include refreshAuth
  return (
      <AuthContext.Provider value={{
        userId,
        setAuthData: (id) => setUserId(id),

        clearAuthData: async () => {
          try {
            await axiosInstance.post('/auth/logout', {}, {
              withCredentials: true
            });
            setUserId(null);
            return true
          } catch (error) {
            setUserId(null);
            return false;
          }
        },

        refreshAuth,
        isAuthLoaded,
      }}>
        {children}
      </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);