import { create } from "zustand";
import axios from "axios";

export const useProductStore = create((set) => ({
  products: [],
  total: 0,
  categories: [],
  loading: false,

  fetchProducts: async (limit = 10, skip = 0) => {
    set({ loading: true });

    const res = await axios.get(
      `https://dummyjson.com/products?limit=${limit}&skip=${skip}`,
    );
    console.log(res);

    set({
      products: res.data.products,
      total: res.data.total,
      loading: false,
    });
  },

  searchProducts: async (query) => {
    set({ loading: true });

    try {
      const res = await axios.get(
        `https://dummyjson.com/products/search?q=${query}`,
      );

      set({
        products: res.data.products,
        total: res.data.total,
        loading: false,
      });
    } catch (err) {
      console.log("API Error:", err.message);

      set({ loading: false });
    }
  },

  fetchCategories: async () => {
    const res = await axios.get("https://dummyjson.com/products/categories");

    set({ categories: res.data });
  },

  filterByCategory: async (category) => {
    const res = await axios.get(
      `https://dummyjson.com/products/category/${category}`,
    );

    set({ products: res.data.products });
  },
}));
