import React, {useState} from "react";
import {Link, useNavigate} from "react-router-dom";
import {axiosInstance} from "@/lib/axios";
import {Button} from "@/components/ui/button";
import {useAuth} from "@/providers/AuthContext";

const SignupPage = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const {setAuthData} = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      let imageUrl = "";

      if (imageFile) {
        const formDataImage = new FormData();
        formDataImage.append("file", imageFile);
        const uploadRes = await axiosInstance.post("/users/uploadProfileImage", formDataImage);
        imageUrl = uploadRes.data.url;
      }

      const formData = new FormData();
      formData.append("firstName", firstName);
      formData.append("lastName", lastName);
      formData.append("email", email);
      formData.append("password", password);
      if (imageUrl) formData.append("imageUrl", imageUrl);

      const response = await axiosInstance.post("/auth/register", formData, {
        headers: {"Content-Type": "multipart/form-data"},
        withCredentials: true,
      });

      if (response.status === 201) {
        setAuthData(response.data.id); // Added
        navigate("/auth-callback");
      }
    } catch (err) {
      console.error("Signup error:", err);
      setError("Failed to register. Try again.");
    }
  };

  return (
      <div className="flex flex-col items-center justify-center h-screen bg-gray-900">
        <form onSubmit={handleSubmit} className="bg-zinc-800 p-6 rounded shadow-md w-full max-w-sm">
          <h2 className="text-white text-2xl mb-4">Sign Up</h2>
          {error && <p className="text-red-500 mb-4">{error}</p>}

          <div className="mb-4">
            <label className="block text-zinc-300 mb-1">First Name</label>
            <input
                type="text"
                className="w-full p-2 rounded border border-zinc-600 bg-zinc-700 text-white"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                required
            />
          </div>

          <div className="mb-4">
            <label className="block text-zinc-300 mb-1">Last Name</label>
            <input
                type="text"
                className="w-full p-2 rounded border border-zinc-600 bg-zinc-700 text-white"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                required
            />
          </div>

          <div className="mb-4">
            <label className="block text-zinc-300 mb-1">Email</label>
            <input
                type="email"
                className="w-full p-2 rounded border border-zinc-600 bg-zinc-700 text-white"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
            />
          </div>

          <div className="mb-4">
            <label className="block text-zinc-300 mb-1">Password</label>
            <input
                type="password"
                className="w-full p-2 rounded border border-zinc-600 bg-zinc-700 text-white"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
            />
          </div>

          <div className="mb-4">
            <label className="block text-zinc-300 mb-1">Confirm Password</label>
            <input
                type="password"
                className="w-full p-2 rounded border border-zinc-600 bg-zinc-700 text-white"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
            />
          </div>

          <div className="mb-4">
            <label className="block text-zinc-300 mb-1">Profile Picture</label>
            <div className="flex items-center space-x-4">
              <label
                  htmlFor="profileImage"
                  className="bg-green-500 hover:bg-green-800 text-white text-sm px-4 py-2 rounded cursor-pointer"
              >
                📤 Upload File
              </label>

              <span className="text-zinc-400 text-sm">
      {imageFile ? imageFile.name : "No file chosen"}
    </span>

              <input
                  id="profileImage"
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => setImageFile(e.target.files?.[0] || null)}
              />
            </div>
          </div>

          <Button type="submit" className="w-full">
            Create Account
          </Button>

          <p className="text-zinc-400 text-sm text-center mt-4">
            Already have an account?{" "}
            <Link to="/login" className="text-emerald-500 hover:underline">
              Sign In
            </Link>
          </p>
        </form>
      </div>
  );
};

export default SignupPage;
