import { create } from "zustand";
import axios from "axios";

export const useAuthStore = create((set) => ({
  user: null,
  token: null,

  // Login
  login: async (credentials) => {
    const res = await axios.post(
      "https://dummyjson.com/auth/login",
      credentials,
      {
        headers: {
          "Content-Type": "application/json",
        },
      },
    );

    // Store in localStorage
    localStorage.setItem("token", res.data.token);
    localStorage.setItem("user", JSON.stringify(res.data));

    set({
      user: res.data,
      token: res.data.token,
    });
  },

  //  Logout
  logout: () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    set({
      user: null,
      token: null,
    });
  },

  // Restore user on refresh
  loadUser: () => {
    const token = localStorage.getItem("token");
    const user = localStorage.getItem("user");

    if (token && user) {
      set({
        token,
        user: JSON.parse(user),
      });
    }
  },
}));
