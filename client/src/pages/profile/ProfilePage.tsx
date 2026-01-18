import {useEffect, useState} from "react";
import {useProfileStore} from "@/stores/useProfileStore.ts";
import {Input} from "@/components/ui/input";
import {Button} from "@/components/ui/button";
import {Dialog, DialogContent, DialogTrigger} from "@/components/ui/dialog";
import {axiosInstance} from "@/lib/axios.ts";

const ProfilePage = () => {
  const {
    user,
    fetchUserData,
    updateUserData,
    deleteUserData,
  } = useProfileStore();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imageUrl, setImageUrl] = useState("");
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  useEffect(() => {
    fetchUserData();
  }, [fetchUserData]);

  useEffect(() => {
    if (user) {
      setFirstName(user.firstName || "");
      setLastName(user.lastName || "");
      setEmail(user.email || "");
      setImageUrl(user.imageUrl || "");
    }
  }, [user]);

  const handleUpdate = async () => {
    let uploadedImageUrl = imageUrl;

    if (imageFile) {
      const formData = new FormData();
      formData.append("file", imageFile);
      const res = await axiosInstance.post("/users/uploadProfileImage", formData);
      uploadedImageUrl = res.data.url;
    }

    await updateUserData({
      firstName,
      lastName,
      imageUrl: uploadedImageUrl,
    });
  };

  const handleDelete = async () => {
    await deleteUserData();
    window.location.href = "/register";
  };

  return (
      <div className="max-w-xl mx-auto mt-10 space-y-6 p-4 bg-zinc-900 rounded-lg text-white">
        <h2 className="text-2xl font-semibold">Your Profile</h2>

        <div className="space-y-4">
          <Input
              placeholder="First Name"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
          />
          <Input
              placeholder="Last Name"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
          />
          <Input
              placeholder="Email"
              value={email}
              disabled={true}
          />
          <Input
              type="file"
              accept="image/*"
              onChange={(e) => setImageFile(e.target.files?.[0] || null)}
          />
          {imageUrl && (
              <img
                  src={imageUrl}
                  alt="Profile"
                  className="h-32 w-32 object-cover rounded-full border mt-2"
              />
          )}
        </div>

        <div className="flex gap-4 mt-6">
          <Button onClick={handleUpdate} className="bg-green-500 hover:bg-green-400">
            Update Profile
          </Button>

          <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
            <DialogTrigger asChild>
              <Button variant="destructive">Delete Profile</Button>
            </DialogTrigger>

            <DialogContent className="bg-zinc-900 p-6 text-white">
              <h3 className="text-lg font-semibold mb-4">Confirm Deletion</h3>
              <p className="mb-4">Are you sure you want to delete your profile?<br/>This action is
                permanent.</p>
              <div className="flex gap-4">
                <Button variant="ghost" onClick={() => setShowDeleteDialog(false)}>
                  Cancel
                </Button>
                <Button variant="destructive" onClick={handleDelete}>
                  Yes, Delete
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>
  );
};

export default ProfilePage;
