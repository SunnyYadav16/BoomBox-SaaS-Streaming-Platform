import ReactPlayer from "react-player/youtube";
import {useState} from "react";
import {Dialog, DialogContent, DialogTrigger} from "@/components/ui/dialog.tsx";
import {Play} from "lucide-react";
import {Button} from "@/components/ui/button.tsx";

interface YouTubePlayerProps {
  videoId: string;
  songTitle: string
}

const YouTubePlayer: React.FC<YouTubePlayerProps> = ({videoId, songTitle}) => {
  if (!videoId) {
    return <Button
        size="icon"
        className="absolute bottom-3 right-12 bg-red-500
            opacity-0 translate-y-2 group-hover:opacity-0 group-hover:translate-y-0"
        aria-label={`Watch ${songTitle} on YouTube`}
    >
      <Play className="size-5 text-white"/>
    </Button>
  }

  const [open, setOpen] = useState(false);
  return (
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <Button
              size="icon"
              className="absolute bottom-3 right-12 bg-red-500 hover:bg-red-400 hover:scale-105 transition-all
            opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0"
          >
            <Play className="size-5 text-white"/>
          </Button>
        </DialogTrigger>

        <DialogContent
            className="max-w-5xl bg-zinc-900 p-4"
            style={{
              maxWidth: "900px",
              width: "100%",
              height: "auto",
              padding: "1rem",
              backgroundColor: "#0f0f0f",
            }}
            aria-label={`YouTube video for ${songTitle}`}
        >
          <div className="w-full max-w-3xl">
            <ReactPlayer
                url={`https://www.youtube.com/watch?v=${videoId}`}
                width="105%"
                height="600px"
                controls
                playing
            />
          </div>
        </DialogContent>
      </Dialog>
  );
};

export default YouTubePlayer;
