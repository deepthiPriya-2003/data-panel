"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import axios from "axios";
import {
  Container,
  Typography,
  Button,
  Card,
  CardContent,
} from "@mui/material";

export default function UserDetail() {
  const { id } = useParams();
  const router = useRouter();

  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      const res = await axios.get(`https://dummyjson.com/users/${id}`);
      setUser(res.data);
    };

    fetchUser();
  }, [id]);

  if (!user) return <p>Loading...</p>;

  return (
    <Container sx={{ mt: 4 }}>
      <Button variant="outlined" onClick={() => router.push("/users")}>
        Back to Users
      </Button>

      <Card sx={{ mt: 3 }}>
        <CardContent>
          <Typography variant="h5">
            {user.firstName} {user.lastName}
          </Typography>

          <Typography>Email: {user.email}</Typography>
          <Typography>Phone: {user.phone}</Typography>
          <Typography>Gender: {user.gender}</Typography>
          <Typography>Age: {user.age}</Typography>
          <Typography>Company: {user.company?.name}</Typography>
          <Typography>Address: {user.address?.address}</Typography>
        </CardContent>
      </Card>
    </Container>
  );
}
