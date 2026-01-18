import {useMusicStore} from "@/stores/useMusicStore";
import FeaturedGridSkeleton from "@/components/skeletons/FeaturedGridSkeleton.tsx";
import PlayButton from "@/pages/home/components/PlayButton.tsx";
import YoutubePlayer from "@/pages/home/components/YoutubePlayer.tsx";

const FeaturedSection = () => {
  const {featuredSongs, error, isLoading} = useMusicStore();

  if (isLoading) return <FeaturedGridSkeleton/>;

  if (error) return <p className='text-red-500 mb-4 text-lg'>{error}</p>;

  return (
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8'>
        {featuredSongs.map((song) => (
            <div
                key={song.id}
                className='group relative flex items-center bg-zinc-800/50 rounded-md overflow-hidden
	hover:bg-zinc-700/50 transition-colors cursor-pointer'
                aria-label={`Featured song: ${song.title} by ${song.artist}`}
            >
              <img
                  src={song.imageUrl}
                  alt={`Album art for ${song.title} by ${song.artist}`}
                  className='w-16 sm:w-20 h-16 sm:h-20 object-cover flex-shrink-0'
              />
              <div className='flex-1 p-4'>
                <p className='font-medium truncate'>{song.title}</p>
                <p className='text-sm text-zinc-400 truncate'>{song.artist}</p>
              </div>
              <PlayButton song={song}/>
              <YoutubePlayer videoId={song.videoId} songTitle={song.title}/>
            </div>
        ))}
      </div>
  );
};
export default FeaturedSection;
