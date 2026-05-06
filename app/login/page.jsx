"use client";

import { useState, useEffect } from "react";
import { TextField, Button, Container, Typography } from "@mui/material";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/authStore";

export default function LoginPage() {
  const router = useRouter();

  const login = useAuthStore((state) => state.login);
  const token = useAuthStore((state) => state.token);
  const loadUser = useAuthStore((state) => state.loadUser);

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  //  load from localstorage
  useEffect(() => {
    loadUser();
  }, []);

  // auto redirects if alreay loggedin
  useEffect(() => {
    if (token) {
      router.push("/dashboard");
    }
  }, [token]);

  const onSubmitForm = async (e) => {
    e.preventDefault();

    try {
      await login({ username, password });
      router.push("/dashboard");
    } catch (err) {
      alert("Login failed");
    }
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 10 }}>
      <Typography variant="h4" gutterBottom>
        Admin Login
      </Typography>

      <form onSubmit={onSubmitForm}>
        <TextField
          fullWidth
          label="Username"
          margin="normal"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <TextField
          fullWidth
          type="password"
          label="Password"
          margin="normal"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <Button variant="contained" fullWidth type="submit">
          Login
        </Button>
      </form>
    </Container>
  );
}
