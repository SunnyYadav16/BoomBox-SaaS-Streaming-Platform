import {useAuth} from "@/providers/AuthContext.tsx";
import {useEffect, useState} from "react";
import {User} from "@/types";
import {axiosInstance} from "@/lib/axios.ts";
import {useAuthStore} from "@/stores/useAuthStore.ts";

export const useUser = () => {
  const {userId, refreshAuth, isAuthLoaded} = useAuth();
  const {isAdmin} = useAuthStore();
  const [isLoaded, setIsLoaded] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const fetchUserData = async () => {
      if (!isAuthLoaded) return;

      if (!userId) {
        setUser(null);
        setIsLoaded(true);
        return;
      }

      try {
        const response = await axiosInstance.get('/auth/me', {withCredentials: true});
        setUser({
          id: response.data.id,
          email: response.data.email,
          firstName: response.data.first_name,
          lastName: response.data.last_name,
          imageUrl: response.data.imageUrl || undefined,
        });
      } catch (error) {
        console.error("Error fetching user data:", error);
        setUser(null);
      } finally {
        setIsLoaded(true);
      }
    };

    fetchUserData();
  }, [userId, isAuthLoaded]);

  return {
    isLoaded,
    isSignedIn: !!userId,
    user,
    isAdmin,
    refreshUser: refreshAuth
  };
};