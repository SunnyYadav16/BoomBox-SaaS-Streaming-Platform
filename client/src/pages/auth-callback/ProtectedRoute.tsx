import {Navigate, Outlet, useLocation} from 'react-router-dom';
import {useUser} from '@/providers/useUser';

interface ProtectedRouteProps {
  adminOnly?: boolean;
  redirectTo?: string;
}

const ProtectedRoute = ({adminOnly = false, redirectTo = '/login'}: ProtectedRouteProps) => {
  const {isSignedIn, isAdmin, isLoaded} = useUser();
  const location = useLocation();

  if (!isLoaded) {
    // Don't render anything or redirect until user info is loaded
    return (
        <div className="flex items-center justify-center h-screen text-white text-lg">
          Loading...
        </div>
    );
  }

  if (!isSignedIn) {
    return <Navigate to={redirectTo} state={{from: location}} replace/>;
  }

  if (adminOnly && !isAdmin) {
    return <Navigate to="/unauthorized" replace/>;
  }

  return <Outlet/>;
};

export default ProtectedRoute;
