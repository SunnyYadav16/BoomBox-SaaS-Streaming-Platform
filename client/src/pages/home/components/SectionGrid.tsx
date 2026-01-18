import {Song} from "@/types";
import SectionGridSkeleton from "./SectionGridSkeleton";
import {Button} from "@/components/ui/button";
import PlayButton from "@/pages/home/components/PlayButton.tsx";
import YoutubePlayer from "@/pages/home/components/YoutubePlayer.tsx";

type SectionGridProps = {
  title: string;
  songs: Song[];
  isLoading: boolean;
};
const SectionGrid = ({songs, title, isLoading}: SectionGridProps) => {
  if (isLoading) return <SectionGridSkeleton/>;

  return (
      <div className='mb-8'>
        <div className='flex items-center justify-between mb-4'>
          <h2 className='text-xl sm:text-2xl font-bold'>{title}</h2>
          <Button variant='link' className='text-sm text-zinc-400 hover:text-white'
                  aria-label={`Show all ${title}`}>
            Show all
          </Button>
        </div>

        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4'>
          {songs.map((song) => (
              <div
                  key={song.id}
                  className='bg-zinc-800/40 p-4 rounded-md hover:bg-zinc-700/40 transition-all group cursor-pointer'
                  aria-label={`${song.title} by ${song.artist}`}
              >
                <div className='relative mb-4'>
                  <div className='aspect-square rounded-md shadow-lg overflow-hidden'>
                    <img
                        src={song.imageUrl}
                        alt={`Album art for ${song.title} by ${song.artist}`}
                        className='w-full h-full object-cover transition-transform duration-300
									group-hover:scale-105'
                    />
                  </div>
                  <PlayButton song={song}/>
                  <YoutubePlayer videoId={song.videoId} songTitle={song.title}/>
                </div>
                <h3 className='font-medium mb-2 truncate'>{song.title}</h3>
                <p className='text-sm text-zinc-400 truncate'>{song.artist}</p>
              </div>
          ))}
        </div>
      </div>
  );
};
export default SectionGrid;
