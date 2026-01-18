import {ResizableHandle, ResizablePanel, ResizablePanelGroup} from "@/components/ui/resizable.tsx";
import {Outlet} from "react-router-dom";
import LeftSidebar from "@/layout/components/LeftSidebar.tsx";
import FriendsActivity from "@/layout/components/FriendsActivity.tsx";
import AudioPlayer from "@/layout/components/AudioPlayer.tsx";
import {PlaybackControls} from "@/layout/components/PlaybackControls.tsx";
import {useEffect, useState} from "react";

const MainLayout = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  return (
      <div className={"h-screen bg-black text-white flex flex-col"}>

        <ResizablePanelGroup direction={"horizontal"}
                             className={"flex-1 flex h-full overflow-hidden p-2"}>

          <AudioPlayer/>

          {/* LEFT SIDEBAR */}
          <ResizablePanel defaultSize={20} minSize={isMobile ? 0 : 10} maxSize={30}
                          id="left-sidebar-panel">
            <LeftSidebar/>
          </ResizablePanel>

          <ResizableHandle className={"w-2 bg-black rounded-lg transition-colors"} id="left-handle"
                           aria-controls="left-sidebar-panel"
                           aria-label="Resize left sidebar"/>


          {/* Main Content */}
          <ResizablePanel defaultSize={20} minSize={isMobile ? 80 : 60} id="main-content-panel">
            <Outlet>

            </Outlet>
          </ResizablePanel>

          {!isMobile && (
              <>
                <ResizableHandle className={"w-2 bg-black rounded-lg transition-colors"}
                                 id="right-handle"
                                 aria-controls="right-sidebar-panel"
                                 aria-label="Resize right sidebar"/>

                {/* Right SIDEBAR */}
                <ResizablePanel defaultSize={20} minSize={0} maxSize={25} collapsedSize={0}
                                id="right-sidebar-panel">
                  <FriendsActivity/>
                </ResizablePanel>
              </>
          )}
        </ResizablePanelGroup>

        <PlaybackControls/>

      </div>
  )

}

export default MainLayout