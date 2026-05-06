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
  CardMedia,
  Grid,
} from "@mui/material";

export default function ProductDetail() {
  const { id } = useParams();
  const router = useRouter();

  const [product, setProduct] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      const res = await axios.get(`https://dummyjson.com/products/${id}`);
      setProduct(res.data);
    };

    fetchProduct();
  }, [id]);

  if (!product) return <p>Loading...</p>;

  return (
    <Container sx={{ mt: 4 }}>
      <Button variant="outlined" onClick={() => router.push("/products")}>
        Back to Products
      </Button>

      <Card sx={{ mt: 3, p: 2 }}>
        <Grid container spacing={2}>
          {/* Image */}
          <Grid item="true" xs={12} md={6}>
            <CardMedia component="img" height="300" image={product.thumbnail} />
          </Grid>

          {/* Details */}
          <Grid item="true" xs={12} md={6}>
            <CardContent>
              <Typography variant="h5">{product.title}</Typography>

              <Typography sx={{ mt: 1 }}>{product.description}</Typography>

              <Typography sx={{ mt: 2 }}>Price: ₹ {product.price}</Typography>

              <Typography>Rating: {product.rating}</Typography>

              <Typography>Category: {product.category}</Typography>
            </CardContent>
          </Grid>
        </Grid>
      </Card>
    </Container>
  );
}
