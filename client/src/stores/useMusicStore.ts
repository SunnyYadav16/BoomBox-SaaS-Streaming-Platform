import {axiosInstance} from "@/lib/axios";
import {Album, Song, Stats} from "@/types";
import {create} from "zustand";
import toast from "react-hot-toast";

interface MusicStore {
  songs: Song[];
  albums: Album[];
  isLoading: boolean;
  error: string | null;
  currentAlbum: Album | null;
  featuredSongs: Song[];
  madeForYouSongs: Song[];
  trendingSongs: Song[];
  stats: Stats;

  fetchSongs: () => Promise<void>;
  loadSongs: () => Promise<void>;
  fetchFeaturedSongs: () => Promise<void>;
  fetchAlbums: () => Promise<void>;
  fetchAlbumById: (id: string) => Promise<void>;
  fetchMadeForYouSongs: () => Promise<void>;
  fetchTrendingSongs: () => Promise<void>;
  fetchStats: () => Promise<void>;
  deleteSong: (id: string) => Promise<void>;
  deleteAlbum: (id: string) => Promise<void>;
}

export const useMusicStore = create<MusicStore>((set) => ({
  songs: [],
  albums: [],
  featuredSongs: [],
  isLoading: false,
  error: null,
  currentAlbum: null,
  madeForYouSongs: [],
  trendingSongs: [],
  stats: {
    totalSongs: 0,
    totalAlbums: 0,
    totalUsers: 0,
    totalArtists: 0,
  },

  fetchSongs: async () => {
    set({isLoading: true, error: null});
    try {
      const response = await axiosInstance.get("/song");
      set({songs: response.data});
    } catch (error: any) {
      set({error: error.message});
    } finally {
      set({isLoading: false});
    }
  },

  loadSongs: async () => {
    try {
      set({isLoading: true});
      const response = await axiosInstance.get('/song');
      set({songs: response.data, isLoading: false});
    } catch (error: any) {
      set({error: error.message, isLoading: false});
    }
  },

  fetchFeaturedSongs: async () => {
    set({isLoading: true, error: null});
    try {
      const response = await axiosInstance.get("/song/featured");
      set({featuredSongs: response.data});
    } catch (error: any) {
      set({error: error.response.data.message});
    } finally {
      set({isLoading: false});
    }
  },

  fetchAlbums: async () => {
    set({isLoading: true, error: null});
    try {
      const response = await axiosInstance.get("/album");
      set({albums: response.data});
    } catch (error: any) {
      set({error: error.message});
    } finally {
      set({isLoading: false});
    }
  },

  fetchAlbumById: async (id) => {
    set({isLoading: true, error: null});
    try {
      const response = await axiosInstance.get(`/album/${id}`);
      set({currentAlbum: response.data});
    } catch (error: any) {
      set({error: error.message});
    } finally {
      set({isLoading: false});
    }
  },

  fetchMadeForYouSongs: async () => {
    set({isLoading: true, error: null});
    try {
      const response = await axiosInstance.get("/song/made-for-you");
      set({madeForYouSongs: response.data});
    } catch (error: any) {
      set({error: error.response.data.message});
    } finally {
      set({isLoading: false});
    }
  },

  fetchTrendingSongs: async () => {
    set({isLoading: true, error: null});
    try {
      const response = await axiosInstance.get("/song/trending");
      set({trendingSongs: response.data});
    } catch (error: any) {
      set({error: error.response.data.message});
    } finally {
      set({isLoading: false});
    }
  },

  fetchStats: async () => {
    set({isLoading: true, error: null});
    try {
      const response = await axiosInstance.get("/stat");
      set({stats: response.data});
    } catch (error: any) {
      set({error: error.message});
    } finally {
      set({isLoading: false});
    }
  },

  deleteSong: async (id) => {
    set({isLoading: true, error: null});
    try {
      await axiosInstance.delete(`/admin/songs/${id}`);
      set((state) => ({
        songs: state.songs.filter((song) => song.id !== id),
      }));
      toast.success("Song deleted successfully");
    } catch (error: any) {
      toast.error("Error deleting song");
    } finally {
      set({isLoading: false});
    }
  },

  deleteAlbum: async (id) => {
    set({isLoading: true, error: null});
    try {
      await axiosInstance.delete(`/admin/albums/${id}`);
      set((state) => ({
        albums: state.albums.filter((album) => album.id !== id),
        songs: state.songs.map((song) =>
            song.albumId === state.albums.find((a) => a.id === id)?.title ? {
              ...song,
              album: null
            } : song
        ),
      }));
      toast.success("Album deleted successfully");
    } catch (error: any) {
      toast.error("Failed to delete album: " + error.message);
    } finally {
      set({isLoading: false});
    }
  },
}));
