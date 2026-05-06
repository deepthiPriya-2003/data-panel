"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/authStore";
import { AppBar, Toolbar, Typography, Button, Container } from "@mui/material";

export default function Dashboard() {
  const router = useRouter();
  const { token, user, logout, loadUser } = useAuthStore();

  const [loading, setLoading] = useState(true);

  // Load user from localStorage
  useEffect(() => {
    loadUser();
    setLoading(false);
  }, []);

  // Protect route after loading
  useEffect(() => {
    if (!loading && !token) {
      router.push("/login");
    }
  }, [token, loading]);

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  if (loading) return null;

  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            DataPanel
          </Typography>

          <Button color="inherit" onClick={() => router.push("/users")}>
            Users
          </Button>

          <Button color="inherit" onClick={() => router.push("/products")}>
            Products
          </Button>

          <Button color="inherit" onClick={handleLogout}>
            Logout
          </Button>
        </Toolbar>
      </AppBar>

      <Container sx={{ mt: 4 }}>
        <Typography variant="h4" gutterBottom>
          Welcome, {user?.firstName || "Admin"}
        </Typography>

        <Typography variant="body1">
          Explore the users and products sections.
        </Typography>
      </Container>
    </>
  );
}
