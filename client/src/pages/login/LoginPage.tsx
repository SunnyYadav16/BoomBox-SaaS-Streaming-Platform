import React, {useState} from "react";
import {Link, useNavigate} from "react-router-dom";
import {axiosInstance} from "@/lib/axios";
import {useAuth} from "@/providers/AuthContext";
import {Button} from "@/components/ui/button";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const {setAuthData} = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const response = await axiosInstance.post(
          "/auth/login",
          {email, password},
          {withCredentials: true}
      );
      const {id} = response.data;
      setAuthData(id);
      if (response.status === 200) {
        navigate("/auth-callback");
      }
    } catch (err) {
      console.error("Login error:", err);
      setError("Invalid credentials");
    }
  };

  return (
      <div className="flex flex-col items-center justify-center h-screen bg-gray-900">
        <form onSubmit={handleSubmit} className="bg-zinc-800 p-6 rounded shadow-md w-full max-w-sm">
          <h2 className="text-white text-2xl mb-4">Sign In</h2>
          {error && <p className="text-red-500 mb-4">{error}</p>}
          <div className="mb-4">
            <label htmlFor="email" className="block text-zinc-300 mb-1">
              Email
            </label>
            <input
                id="email"
                type="email"
                className="w-full p-2 rounded border border-zinc-600 bg-zinc-700 text-white"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
            />
          </div>
          <div className="mb-4">
            <label htmlFor="password" className="block text-zinc-300 mb-1">
              Password
            </label>
            <input
                id="password"
                type="password"
                className="w-full p-2 rounded border border-zinc-600 bg-zinc-700 text-white"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
            />
          </div>
          <Button type="submit" className="w-full">
            Sign In
          </Button>

          {/* Link to Registration Page */}
          <p className="text-zinc-400 text-sm text-center mt-4">
            Don't have an account?{" "}
            <Link to="/register" className="text-emerald-500 hover:underline">
              Sign Up
            </Link>
          </p>
        </form>
      </div>
  );
};

export default LoginPage;
