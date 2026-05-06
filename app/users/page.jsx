"use client";

import { useEffect, useState, useRef } from "react";
import { useUserStore } from "@/store/userStore";
import {
  Container,
  Typography,
  TextField,
  Button,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
} from "@mui/material";
import { useRouter } from "next/navigation";

export default function UsersPage() {
  const router = useRouter();

  const { users, fetchUsers, searchUsers, total } = useUserStore();

  const [page, setPage] = useState(0);
  const [search, setSearch] = useState("");
  const [mode, setMode] = useState("all"); // all | search
  const limit = 10;

  const searchTimeout = useRef(null);

  // Load users
  useEffect(() => {
    if (mode === "all") {
      fetchUsers(limit, page * limit);
    }
  }, [page, mode]);

  // Debounced Search (FIX NETWORK ERROR)
  const handleSearch = (value) => {
    setSearch(value);
    setPage(0);

    clearTimeout(searchTimeout.current);

    searchTimeout.current = setTimeout(() => {
      if (!value.trim()) {
        setMode("all");
        fetchUsers(limit, 0);
      } else {
        setMode("search");
        searchUsers(value);
      }
    }, 500);
  };

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        Users
      </Typography>

      {/* Search */}
      <TextField
        label="Search Users"
        value={search}
        onChange={(e) => handleSearch(e.target.value)}
        sx={{ mr: 2 }}
      />

      {/* Table */}
      <Table sx={{ mt: 3 }}>
        <TableHead>
          <TableRow>
            <TableCell>Name</TableCell>
            <TableCell>Email</TableCell>
            <TableCell>Gender</TableCell>
            <TableCell>Phone</TableCell>
            <TableCell>Company</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {users.map((user) => (
            <TableRow key={user.id}>
              <TableCell
                onClick={() => router.push(`/users/${user.id}`)}
                sx={{ cursor: "pointer", color: "blue" }}
              >
                {user.firstName} {user.lastName}
              </TableCell>

              <TableCell>{user.email}</TableCell>
              <TableCell>{user.gender}</TableCell>
              <TableCell>{user.phone}</TableCell>
              <TableCell>{user.company?.name}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {/* Pagination */}
      <div style={{ marginTop: "20px" }}>
        <Button
          disabled={mode !== "all" || page === 0}
          onClick={() => setPage((prev) => prev - 1)}
        >
          Prev
        </Button>

        <Button
          disabled={mode !== "all" || (page + 1) * limit >= total}
          onClick={() => setPage((prev) => prev - 1)}
        >
          Next
        </Button>
      </div>
    </Container>
  );
}
