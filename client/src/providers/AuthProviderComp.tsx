import {ReactNode, useEffect, useState} from "react";
import {axiosInstance} from "@/lib/axios";
import {Loader} from "lucide-react";
import {useAuth} from "@/providers/AuthContext.tsx";
import {useAuthStore} from "@/stores/useAuthStore.ts";
import {useChatStore} from "@/stores/useChatStore.ts";

interface AuthProviderComponentProps {
  children: ReactNode;
}

const AuthProviderComponent = ({children}: AuthProviderComponentProps) => {
  const {userId} = useAuth(); // Getting userId to track auth state
  const [loading, setLoading] = useState(true);
  const checkAdminStatus = useAuthStore(state => state.checkAdminStatus);
  const {initSocket, disconnectSocket} = useChatStore();

  useEffect(() => {
    // Configure axios to send cookies with every request
    axiosInstance.defaults.withCredentials = true;

    const initAuth = async () => {
      try {
        if (userId) {
          // If a user is logged in, check the admin status
          await checkAdminStatus();
          initSocket(userId);
        }
        setLoading(false);
      } catch (error) {
        setLoading(false);
      }
    };
    initAuth();

    return () => disconnectSocket();

  }, [userId, checkAdminStatus, initSocket, disconnectSocket]);

  if (loading) {
    return (
        <div className="h-screen w-full flex items-center justify-center">
          <Loader className="h-8 w-8 text-emerald-500 animate-spin"/>
        </div>
    );
  }

  return <>{children}</>;
};

export default AuthProviderComponent;