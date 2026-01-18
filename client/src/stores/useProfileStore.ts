import {User} from "@/types";
import {create} from "zustand";
import {axiosInstance} from "@/lib/axios";
import toast from "react-hot-toast";

interface ProfileStore {
  user: User | null;
  isLoading: boolean;
  error: string | null;

  fetchUserData: () => Promise<void>;
  updateUserData: (data: {
    firstName: string;
    lastName: string;
    imageUrl: string
  }) => Promise<void>;
  deleteUserData: () => Promise<void>;
}

export const useProfileStore = create<ProfileStore>((set) => ({
  user: null,
  isLoading: false,
  error: null,

  fetchUserData: async () => {
    set({isLoading: true, error: null});
    try {
      const response = await axiosInstance.get("/users/user-profile");
      set({user: response.data});
    } catch (error: any) {
      set({error: error.response?.data?.message || "Failed to fetch user data."});
    } finally {
      set({isLoading: false});
    }
  },

  updateUserData: async (data) => {
    set({isLoading: true, error: null});
    try {
      await axiosInstance.patch("/users/user-profile", data);
      toast.success("User profile updated!");
    } catch (error: any) {
      set({error: error.response?.data?.message || "Failed to update user data."});
    } finally {
      set({isLoading: false});
    }
  },

  deleteUserData: async () => {
    set({isLoading: true, error: null});
    try {
      await axiosInstance.delete("/users/user-profile");
      set({user: null});
      toast.success("User deleted successfully");
    } catch (error: any) {
      set({error: error.response?.data?.message || "Failed to delete user."});
    } finally {
      set({isLoading: false});
    }
  },
}));
