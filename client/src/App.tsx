import {Route, Routes} from "react-router-dom";
import HomePage from "@/pages/home/HomePage.tsx";
import AuthCallBackPage from "@/pages/auth-callback/AuthCallBackPage.tsx";
import LoginPage from "@/pages/login/LoginPage.tsx";
import RegisterPage from "@/pages/register/RegisterPage.tsx";
import MainLayout from "@/layout/MainLayout.tsx";
import ChatPage from "@/pages/chat/ChatPage.tsx";
import AlbumPage from "@/pages/album/AlbumPage.tsx";
import AdminPage from "@/pages/admin/AdminPage.tsx";
import {Toaster} from "react-hot-toast";
import NotFoundPage from "@/pages/error-pages/NotFoundPage.tsx";
import UnauthorizedPage from "@/pages/error-pages/UnauthorizedPage.tsx";
import ProfilePage from "@/pages/profile/ProfilePage.tsx";
import ProtectedRoute from "@/pages/auth-callback/ProtectedRoute.tsx";

function App() {

  return (
      <>
        <Routes>
          {/* Public routes */}
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/auth-callback" element={<AuthCallBackPage />} />
          <Route path="/unauthorized" element={<UnauthorizedPage />} />

          {/* Public layout with public pages (home, album) */}
          <Route element={<MainLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/album/:albumId" element={<AlbumPage />} />
          </Route>

          {/* Protected routes (signed-in users only) */}
          <Route element={<ProtectedRoute />}>
            <Route element={<MainLayout />}>
              <Route path="/chat" element={<ChatPage />} />
              <Route path="/profile" element={<ProfilePage />} />
            </Route>
          </Route>

          {/* Admin routes (signed in AND admin users only) */}
          <Route element={<ProtectedRoute adminOnly />}>
            <Route path="/admin" element={<AdminPage />} />
          </Route>

          {/* Fallback for unmatched paths */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
        <Toaster/>
      </>
  )
}

export default App
