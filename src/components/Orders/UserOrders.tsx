"use client";

import { useEffect, useState, useContext } from "react";
import { Box, Typography, CircularProgress, Button } from "@mui/material";
import { useTheme } from "@mui/material";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useRouter } from "next/navigation"; // Import Next.js router hook
import ApiContext from "@/contexts/APIContext/ApiContext";
import { APIEndpoints, OrderStatus } from "@/Helpers/Constants";
import { OrderData } from "@/interfaces/orders/Order";
import { OrdersList } from "./OrdersList";
import AppContext from "@/contexts/AppContext/AppContext";

export default function UserOrders() {
  const [orders, setOrders] = useState<OrderData[]>([]);
  const [loading, setLoading] = useState(true);
  const { CallAPIEndpoint } = useContext(ApiContext);
  const router = useRouter(); // Initialize the router
  const { setIsLoadingRequired, isLoadingRequired } = useContext(AppContext);

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  async function FetchMyOrders() {
    setLoading(true);
    CallAPIEndpoint({
      name: APIEndpoints.createNewOrder,
      method: "GET",
      useAuth: true,
    })
      .then((resp: OrderData[]) => {
        setOrders(
          resp?.filter((item) => item?.status !== OrderStatus.completed),
        );
      })
      .finally(() => {
        setLoading(false);
      });
  }

  useEffect(() => {
    FetchMyOrders();
  }, [isLoadingRequired.createdNewOrder]);

  useEffect(() => {
    if (isLoadingRequired.createdNewOrder) {
      FetchMyOrders();
      setIsLoadingRequired((prev) => {
        return { ...prev, createdNewOrder: false };
      });
    }
  }, [isLoadingRequired.createdNewOrder]);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  // Build the URL for order details (user)
  const orderRoute = (orderId: string) => `/orders/${orderId}`;

  if (loading) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "50vh",
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  // Check if there are no orders
  if (!loading && orders.length === 0) {
    return (
      <Box sx={{ textAlign: "center", mt: 8 }}>
        <Typography variant="h6">No orders found.</Typography>
        <Typography variant="body1" sx={{ mt: 2 }}>
          Create a new order by clicking the button below.
        </Typography>
        <Button
          variant="contained"
          sx={{
            mt: 3,
            backgroundColor: "black", // Set background to black
            color: "white", // Set text color to white
            "&:hover": {
              backgroundColor: "gray", // Set a hover effect (optional)
            },
          }}
          onClick={() => router.push("/search")}
        >
          Create New Order
        </Button>
      </Box>
    );
  }

  return (
    <Box sx={{ maxWidth: isMobile ? 600 : 1200, mx: "auto", p: 2 }}>
      <Typography
        variant="h4"
        component="h1"
        sx={{ mb: 3, fontWeight: "bold" }}
      >
        My Orders
      </Typography>

      <OrdersList
        orders={orders}
        formatDate={formatDate}
        orderRoute={orderRoute}
      />
    </Box>
  );
}
