import {Link} from "react-router-dom";
import {LayoutDashboardIcon} from "lucide-react";
import SignedInButtons from "./SignedInButtons";
import {useAuth} from "@/providers/AuthContext.tsx";
import {useEffect} from "react";
import {buttonVariants} from "@/components/ui/button.tsx";
import {cn} from "@/lib/utils.ts";
import {useAuthStore} from "@/stores/useAuthStore.ts";
import {useUser} from "@/providers/useUser.tsx";
import {UserButton} from "@/components/UserButton.tsx";

const TopBar = () => {

  const {userId} = useAuth();
  const {isSignedIn, isLoaded} = useUser();
  const {isAdmin} = useAuthStore()

  useEffect(() => {
  }, [userId]);

  return (
      <div
          className={"flex items-center justify-between p-4 sticky top-0 bg-zinc-900/75 backdrop-blur-md z-10"}>
        <div className={"flex gap-2 items-center"}>
          <img src="/spotify.png" className={"size-8 "} alt="BoomBox logo"/>
          BoomBox
        </div>

        <div className={"flex gap-4 items-center"}>
          {
              isAdmin && (
                  <Link to={"/admin"}
                        className={cn(buttonVariants({variant: "outline"}))}
                        aria-label="Admin Dashboard">
                    <LayoutDashboardIcon className={"size-4 mr-2"}/>
                    Dashboard
                  </Link>
              )
          }

          {isLoaded && isSignedIn ? (
              <UserButton
                  showName={true}
                  afterSignOutUrl="/"
                  userProfileUrl="/profile"
              />
          ) : (
              <SignedInButtons/>
          )}
        </div>
      </div>
  )
}

export default TopBar;