"use client";

import { useEffect, useState, useContext } from "react";
import { Box, Typography, CircularProgress, Button } from "@mui/material";
import { useTheme } from "@mui/material";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useRouter } from "next/navigation"; // Import Next.js router hook
import ApiContext from "@/contexts/APIContext/ApiContext";
import {
  APIEndpoints,
  OrderStatus,
  PageRoutes,
  UserRoles,
} from "@/Helpers/Constants";
import { OrderData } from "@/interfaces/orders/Order";
import { OrdersList } from "./OrdersList";
import UserContext from "@/contexts/UserContext/UserContext";
import TagFacesIcon from "@mui/icons-material/TagFaces";

export default function OrdersPendingPayment() {
  const { user } = useContext(UserContext);
  const [orders, setOrders] = useState<OrderData[]>([]);
  const [loading, setLoading] = useState(true);
  const { CallAPIEndpoint } = useContext(ApiContext);
  const router = useRouter(); // Initialize the router

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  async function FetchMyOrders() {
    setLoading(true);
    if (user?.role === UserRoles.user) {
      CallAPIEndpoint({
        name: APIEndpoints.createNewOrder,
        method: "GET",
        useAuth: true,
      })
        .then((resp: OrderData[]) => {
          setOrders(resp?.filter((item) => item?.status === OrderStatus.ready));
        })
        .finally(() => {
          setLoading(false);
        });
    } else {
      CallAPIEndpoint({
        method: "GET",
        name: APIEndpoints.getAllAdminOrders,
        useAuth: true,
      }).then((resp: OrderData[]) => {
        setOrders(resp?.filter((item) => item?.status === OrderStatus.ready));
        setLoading(false);
      });
    }
  }

  useEffect(() => {
    FetchMyOrders();
  }, [user?.role]);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  // Build the URL for order details (user)
  const orderRoute = (orderId: string) => `${PageRoutes.allOrders}/${orderId}`;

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
        <Typography variant="h6">
          No Payments Pending&nbsp;
          <TagFacesIcon />
        </Typography>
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

  function GiveSumOfAmount(orders: OrderData[]) {
    let totalAmount = 0;
    orders?.forEach((item) => {
      totalAmount = totalAmount + item?.actualPrice;
    });
    return totalAmount;
  }

  return (
    <Box sx={{ maxWidth: isMobile ? 600 : 1200, mx: "auto", p: 2 }}>
      <Typography
        variant="h4"
        component="h1"
        sx={{ mb: 3, fontWeight: "bold" }}
      >
        {user?.role === UserRoles.user
          ? `My Payment Pending Orders`
          : `All Payment Pending Orders`}
      </Typography>
      <Typography
        variant="h6"
        component="h6"
        sx={{ mb: 3, fontWeight: "bold", mt: "2" }}
      >
        {user?.role === UserRoles.user
          ? `Total Payable : `
          : `Total Pending : `}
        <b className="text-red-500">{`$${GiveSumOfAmount(orders)}`}</b>
      </Typography>

      <OrdersList
        orders={orders}
        formatDate={formatDate}
        orderRoute={orderRoute}
        pendingPayment={true}
      />
    </Box>
  );
}
