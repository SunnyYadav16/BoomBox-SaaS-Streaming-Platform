import React, {useEffect, useRef, useState} from 'react';
import {Link, useNavigate} from 'react-router-dom';

import {useAuth} from '@/providers/AuthContext';
import {Avatar, AvatarFallback, AvatarImage} from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {ChevronDown, LogOut, Settings, User} from 'lucide-react';
import {useUser} from '@/providers/useUser';

interface UserButtonProps {
  showName?: boolean;
  defaultOpen?: boolean;
  afterSignOutUrl?: string;
  userProfileUrl?: string;
}

export const UserButton: React.FC<UserButtonProps> = ({
                                                        showName = false,
                                                        defaultOpen = false,
                                                        afterSignOutUrl = '/',
                                                        userProfileUrl = '/profile',
                                                      }) => {
  const {user, isLoaded, isSignedIn} = useUser();
  const {clearAuthData} = useAuth();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleSignOut = async () => {
    try {
      await clearAuthData();
      window.location.href = afterSignOutUrl
    } catch (error) {
      window.location.href = afterSignOutUrl
    } finally {
      window.location.href = afterSignOutUrl
    }
  };

  const navigateToProfile = () => {
    navigate(userProfileUrl);
    setIsOpen(false);
  };

  // Show skeleton loader while loading
  if (!isLoaded) {
    return (
        <div className="flex items-center gap-2" aria-label="Loading user profile">
          <div className="w-8 h-8 rounded-full bg-zinc-800 animate-pulse"></div>
          {showName && <div className="w-20 h-4 bg-zinc-800 animate-pulse rounded"></div>}
        </div>
    );
  }

  // If not signed in, return null
  if (!isSignedIn || !user) {
    return null;
  }

  // Get initials for avatar fallback
  const getInitials = () => {
    if (!user.email) return "U";
    return user.email.charAt(0).toUpperCase();
  };

  return (
      <div ref={dropdownRef}>
        <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
          <DropdownMenuTrigger asChild>
            <button
                className="flex items-center gap-2 rounded-full p-1 hover:bg-zinc-800 transition-colors outline-none"
                aria-label={`User menu for ${user.email}`}
            >
              <Avatar className="h-8 w-8 border border-zinc-700">
                <AvatarImage src={user.imageUrl} alt={`${user.email} profile`}/>
                <AvatarFallback className="bg-emerald-600 text-white">
                  {getInitials()}
                </AvatarFallback>
              </Avatar>
              {showName && (
                  <div className="flex items-center">
                    <span className="text-sm font-medium mr-1">{user.email}</span>
                    <ChevronDown size={16} aria-hidden="true"/>
                  </div>
              )}
            </button>
          </DropdownMenuTrigger>

          <DropdownMenuContent align="end" className="w-56 bg-zinc-900 border-zinc-800 text-white">
            <DropdownMenuLabel>
              <div className="flex flex-col space-y-1">
                <p className="text-sm font-medium">{user.email}</p>
                <p className="text-xs text-zinc-400 truncate">User ID: {user.id}</p>
              </div>
            </DropdownMenuLabel>

            <DropdownMenuSeparator className="bg-zinc-800"/>
            <DropdownMenuItem
                className="cursor-pointer hover:bg-zinc-800 focus:bg-zinc-800"
                onClick={navigateToProfile}
            >
              <User className="mr-2 h-4 w-4"/>
              <Link to={"/profile"}>
                <span>Manage account</span>
              </Link>
            </DropdownMenuItem>

            <DropdownMenuItem
                className="cursor-pointer hover:bg-zinc-800 focus:bg-zinc-800"
                onClick={() => navigate('/settings')}
            >
              <Settings className="mr-2 h-4 w-4"/>
              <span>Settings</span>
            </DropdownMenuItem>

            <DropdownMenuSeparator className="bg-zinc-800"/>

            <DropdownMenuItem
                className="cursor-pointer text-red-500 hover:bg-zinc-800 focus:bg-zinc-800"
                onClick={handleSignOut}
            >
              <LogOut className="mr-2 h-4 w-4"/>
              <span>Sign out</span>
            </DropdownMenuItem>
          </DropdownMenuContent>

        </DropdownMenu>
      </div>
  );
};