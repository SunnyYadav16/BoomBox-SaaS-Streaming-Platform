import {Link} from "react-router-dom";
import {buttonVariants} from "@/components/ui/button.tsx";
import {cn} from "@/lib/utils.ts";
import {HomeIcon, Library, MessageCircle} from "lucide-react";
import {ScrollArea} from "@/components/ui/scroll-area.tsx";
import PlaylistSkeleton from "@/components/skeletons/PlaylistSkeleton.tsx";
import {useMusicStore} from "@/stores/useMusicStore.ts";
import {useEffect} from "react";
import {useAuth} from "@/providers/AuthContext.tsx";

const LeftSidebar = () => {

  const {albums, fetchAlbums, isLoading} = useMusicStore();
  const {userId} = useAuth();

  useEffect(() => {
    fetchAlbums();
  }, [fetchAlbums]);

  return (
      <div className={"h-full flex flex-col gap-2"} role="navigation" aria-label="Main navigation">

        <div className={"rounded-lg bg-zinc-900 p-4"}>
          <div className={"space-y-2"}>
            <Link to={"/"} className={cn(buttonVariants({
              variant: "ghost",
              className: "w-full justify-start text-white hover:bg-zinc-800"
            }))}>
              <HomeIcon className={"mr-2 size-5"} aria-hidden="true"/>
              <span className={"hidden md:inline"}>Home</span>
            </Link>

            {userId && (
                <Link to={"/chat"} className={cn(buttonVariants({
                  variant: "ghost",
                  className: "w-full justify-start text-white hover:bg-zinc-800"
                }))}
                      aria-label="Go to messages"
                >
                  <MessageCircle className={"mr-2 size-5"} aria-hidden="true"/>
                  <span className={"hidden md:inline"}>Messages</span>
                </Link>
            )}
          </div>
        </div>


        <div className={"flex-1 rounded-lg bg-zinc-900 p-4"}>
          <div className={"flex items-center justify-between mb-4"}>
            <div className={"flex items-center text-white px-2"}>
              <Library className={"size-5 mr-2"} aria-hidden="true"/>
              <span className={"hidden md:inline"}>Playlists</span>
            </div>
          </div>

          <ScrollArea className={"h-[calc(100vh-300px)]"}>
            <div className={"space-y-2"} role="list" aria-label="Album list">
              {
                isLoading ?
                    <PlaylistSkeleton/>
                    :
                    (
                        albums.map((album) => (
                            <Link to={`/album/${album.id}`} key={album.id}
                                  className={"p-2 hover:bg-zinc-800 rounded-md flex items-center gap-3 group cursor-pointer"}
                                  role="listitem"
                                  aria-label={`${album.title} by ${album.artist}`}
                            >
                              <img src={album.imageUrl} alt={`Album art for ${album.title}`}
                                   className={"size-12 rounded-md flex-shrink-0 object-cover"}/>

                              <div className={"flex-1 min-w-0 hidden md:block"}>
                                <p className={"font-medium truncate"}>
                                  {album.title}
                                </p>
                                <p className={"text-sm text-zinc-400 truncate"}>
                                  Album: {album.artist}
                                </p>
                              </div>

                            </Link>
                        ))
                    )
              }
            </div>
          </ScrollArea>
        </div>
      </div>
  )
}

export default LeftSidebar;