import {Button} from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {Input} from "@/components/ui/input";
import {axiosInstance} from "@/lib/axios";
import {Plus, Upload} from "lucide-react";
import {useRef, useState} from "react";
import toast from "react-hot-toast";

const AddAlbumDialog = () => {
  const [albumDialogOpen, setAlbumDialogOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const currentYear = new Date().getFullYear();
  const [yearError, setYearError] = useState<string | null>(null);

  const [newAlbum, setNewAlbum] = useState({
    title: "",
    artist: "",
    releaseYear: currentYear,
  });

  const validateYear = (year: number): boolean => {
    // Check if year is a valid number
    if (isNaN(year)) {
      setYearError("Please enter a valid year");
      return false;
    }

    // Check if year is an integer
    if (!Number.isInteger(year)) {
      setYearError("Year must be a whole number");
      return false;
    }

    // Check range (1900 to current year)
    if (year < 1900 || year > currentYear) {
      setYearError(`Year must be between 1900 and ${currentYear}`);
      return false;
    }

    // Clear error if all validations pass
    setYearError(null);
    return true;
  };

  const handleYearChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const yearValue = e.target.value === '' ? '' : parseInt(e.target.value);

    // Allow empty input during typing
    if (yearValue === '') {
      setNewAlbum({...newAlbum, releaseYear: '' as any});
      setYearError(null);
      return;
    }

    // Update the state with the new value
    setNewAlbum({...newAlbum, releaseYear: yearValue as number});

    // Validate the year if it's a number
    if (!isNaN(yearValue as number)) {
      validateYear(yearValue as number);
    }
  };

  const [imageFile, setImageFile] = useState<File | null>(null);

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
    }
  };

  const handleSubmit = async () => {
    if (!validateYear(newAlbum.releaseYear as number)) {
      return;
    }

    setIsLoading(true);

    try {
      if (!imageFile) {
        return toast.error("Please upload an image");
      }

      const formData = new FormData();
      formData.append("title", newAlbum.title);
      formData.append("artist", newAlbum.artist);
      formData.append("releaseYear", newAlbum.releaseYear.toString());
      formData.append("imageFile", imageFile);

      await axiosInstance.post("/admin/albums", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      setNewAlbum({
        title: "",
        artist: "",
        releaseYear: currentYear,
      });
      setImageFile(null);
      setAlbumDialogOpen(false);
      toast.success("Album created successfully");
    } catch (error: any) {
      toast.error("Failed to create album: " + error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
      <Dialog open={albumDialogOpen} onOpenChange={setAlbumDialogOpen}>
        <DialogTrigger asChild>
          <Button className='bg-violet-500 hover:bg-violet-600 text-white'>
            <Plus className='mr-2 h-4 w-4'/>
            Add Album
          </Button>
        </DialogTrigger>
        <DialogContent className='bg-zinc-900 border-zinc-700'>
          <DialogHeader>
            <DialogTitle>Add New Album</DialogTitle>
            <DialogDescription>Add a new album to your collection</DialogDescription>
          </DialogHeader>
          <div className='space-y-4 py-4'>
            <input
                type='file'
                ref={fileInputRef}
                onChange={handleImageSelect}
                accept='image/*'
                className='hidden'
            />
            <div
                className='flex items-center justify-center p-6 border-2 border-dashed border-zinc-700 rounded-lg cursor-pointer'
                onClick={() => fileInputRef.current?.click()}
            >
              <div className='text-center'>
                <div className='p-3 bg-zinc-800 rounded-full inline-block mb-2'>
                  <Upload className='h-6 w-6 text-zinc-400'/>
                </div>
                <div className='text-sm text-zinc-400 mb-2'>
                  {imageFile ? imageFile.name : "Upload album artwork"}
                </div>
                <Button variant='outline' size='sm' className='text-xs'>
                  Choose File
                </Button>
              </div>
            </div>
            <div className='space-y-2'>
              <label className='text-sm font-medium'>Album Title</label>
              <Input
                  value={newAlbum.title}
                  onChange={(e) => setNewAlbum({...newAlbum, title: e.target.value})}
                  className='bg-zinc-800 border-zinc-700'
                  placeholder='Enter album title'
              />
            </div>
            <div className='space-y-2'>
              <label className='text-sm font-medium'>Artist</label>
              <Input
                  value={newAlbum.artist}
                  onChange={(e) => setNewAlbum({...newAlbum, artist: e.target.value})}
                  className='bg-zinc-800 border-zinc-700'
                  placeholder='Enter artist name'
              />
            </div>
            <div className='space-y-2'>
              <label className='text-sm font-medium'>Release Year</label>
              <Input
                  type='number'
                  value={newAlbum.releaseYear}
                  onChange={handleYearChange}
                  className='bg-zinc-800 border-zinc-700'
                  placeholder='Enter release year'
                  min={1900}
                  max={currentYear}
                  aria-describedby="year-error"
                  aria-required="true"
                  aria-invalid={yearError ? "true" : "false"}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant='outline' onClick={() => setAlbumDialogOpen(false)}
                    disabled={isLoading}>
              Cancel
            </Button>
            <Button
                onClick={handleSubmit}
                className='bg-violet-500 hover:bg-violet-600'
                disabled={isLoading || !imageFile || !newAlbum.title || !newAlbum.artist}
            >
              {isLoading ? "Creating..." : "Add Album"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
  );
};
export default AddAlbumDialog;
