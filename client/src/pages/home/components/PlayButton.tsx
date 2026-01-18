import {Button} from "@/components/ui/button";
import {usePlayerStore} from "@/stores/usePlayerStore";
import {Song} from "@/types";
import {Pause, Play} from "lucide-react";

const PlayButton = ({song}: { song: Song }) => {
  const {currentSong, isPlaying, playAlbum, togglePlay} = usePlayerStore();

  // Strong check to prevent false positives
  const isCurrentSong =
      currentSong?.id === song.id &&
      currentSong?.title === song.title &&
      currentSong?.artist === song.artist;

  const handlePlay = () => {
    if (isCurrentSong) {
      togglePlay();
    } else {
      playAlbum([song], 0); // This resets queue, sets currentSong, and starts playback
    }
  };

  return (
      <Button
          size="icon"
          onClick={handlePlay}
          className="absolute bottom-3 right-2 bg-green-500 hover:bg-green-400 hover:scale-105 transition-all
        opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0"
          aria-label={isCurrentSong && isPlaying ? `Pause ${song.title} by ${song.artist}` : `Play ${song.title} by ${song.artist}`}
      >
        {isCurrentSong && isPlaying ? (
            <Pause className="size-5 text-black"/>
        ) : (
            <Play className="size-5 text-black"/>
        )}
      </Button>
  );
};

export default PlayButton;
