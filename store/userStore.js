import { create } from "zustand";
import axios from "axios";

export const useUserStore = create((set) => ({
  users: [],
  total: 0,
  loading: false,

  fetchUsers: async (limit = 10, skip = 0) => {
    set({ loading: true });

    const res = await axios.get(
      `https://dummyjson.com/users?limit=${limit}&skip=${skip}`,
    );

    set({
      users: res.data.users,
      total: res.data.total,
      loading: false,
    });
  },

  searchUsers: async (query) => {
    set({ loading: true });

    const res = await axios.get(
      `https://dummyjson.com/users/search?q=${query}`,
    );

    set({
      users: res.data.users,
      loading: false,
    });
  },
}));
