"use client";

import { useEffect, useState, useRef } from "react";
import { useProductStore } from "@/store/productStore";
import {
  Container,
  Typography,
  TextField,
  Button,
  Card,
  CardContent,
  CardMedia,
  Select,
  MenuItem,
  Grid,
} from "@mui/material";
import { useRouter } from "next/navigation";

export default function ProductsPage() {
  const router = useRouter();

  const {
    products,
    fetchProducts,
    searchProducts,
    categories,
    fetchCategories,
    filterByCategory,
    total,
  } = useProductStore();

  const [page, setPage] = useState(0);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [mode, setMode] = useState("all");

  const limit = 10;
  const searchTimeout = useRef(null);

  // Load categories once
  useEffect(() => {
    fetchCategories();
  }, []);

  // Fetch products only in "all mode"
  useEffect(() => {
    if (mode === "all") {
      fetchProducts(limit, page * limit);
    }
  }, [page, mode]);

  // search
  const handleSearch = (value) => {
    setSearch(value);
    setPage(0);

    clearTimeout(searchTimeout.current);

    searchTimeout.current = setTimeout(() => {
      if (!value.trim()) {
        setMode("all");
        fetchProducts(limit, 0);
      } else {
        setMode("search");
        setCategory("");
        searchProducts(value);
      }
    }, 500);
  };

  // category filter
  const handleCategoryChange = (e) => {
    const value = e.target.value;
    setCategory(value);
    setPage(0);

    if (!value) {
      setMode("all");
      fetchProducts(limit, 0);
    } else {
      setMode("category");
      setSearch("");
      filterByCategory(value);
    }
  };

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4">Products</Typography>

      {/* SEARCH */}
      <TextField
        label="Search Products"
        value={search}
        onChange={(e) => handleSearch(e.target.value)}
        sx={{ mr: 2, mt: 2 }}
      />

      {/* CATEGORY */}
      <Select
        value={category}
        onChange={handleCategoryChange}
        sx={{ ml: 2, mt: 2, minWidth: 200 }}
        displayEmpty
      >
        <MenuItem value="">All Categories</MenuItem>

        {categories.map((cat, index) => (
          <MenuItem key={index} value={cat.slug}>
            {cat.name}
          </MenuItem>
        ))}
      </Select>

      {/* GRID */}
      <Grid container spacing={2} sx={{ mt: 2 }}>
        {products.map((product) => (
          <Grid item="true" xs={12} sm={6} md={4} key={product.id}>
            <Card
              onClick={() => router.push(`/products/${product.id}`)}
              sx={{ cursor: "pointer" }}
            >
              <CardMedia
                component="img"
                height="150"
                image={product.thumbnail}
              />
              <CardContent>
                <Typography variant="h6">{product.title}</Typography>
                <Typography>Price: ₹{product.price}</Typography>
                <Typography>Rating: {product.rating}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* PAGINATION */}
      <div style={{ marginTop: "20px" }}>
        <Button
          disabled={mode !== "all" || page === 0}
          onClick={() => setPage((prev) => prev - 1)}
        >
          Prev
        </Button>

        <Button
          disabled={mode !== "all" || (page + 1) * limit >= total}
          onClick={() => setPage((prev) => prev + 1)}
        >
          Next
        </Button>
      </div>
    </Container>
  );
}
