"use client";
import { useEffect, useState, useContext } from "react";
import {
  Box,
  Typography,
  TextField,
  InputAdornment,
  IconButton,
  Paper,
  CircularProgress,
  Pagination,
  Button,
} from "@mui/material";
import {
  Search as SearchIcon,
  FilterList as FilterIcon,
} from "@mui/icons-material";
import { useTheme } from "@mui/material";
import useMediaQuery from "@mui/material/useMediaQuery";
import ApiContext from "@/contexts/APIContext/ApiContext";
import { APIEndpoints, OrderStatus, UserRoles } from "@/Helpers/Constants";
import { OrderData } from "@/interfaces/orders/Order";
import { OrdersList } from "./OrdersList";
import UserContext from "@/contexts/UserContext/UserContext";
import TagFacesIcon from "@mui/icons-material/TagFaces";
import { useRouter } from "next/navigation";

export default function AdminOrders() {
  const { user } = useContext(UserContext);
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [orders, setOrders] = useState<OrderData[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const entriesPerPage = 10;
  const { CallAPIEndpoint } = useContext(ApiContext);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  // Compute pagination
  const totalPages = Math.ceil(orders.length / entriesPerPage);
  const displayedOrders = orders.slice(
    (currentPage - 1) * entriesPerPage,
    currentPage * entriesPerPage,
  );

  useEffect(() => {
    setLoading(true);
    if (user?.role === UserRoles.user) {
      CallAPIEndpoint({
        name: APIEndpoints.createNewOrder,
        method: "GET",
        useAuth: true,
      })
        .then((resp: OrderData[]) => {
          setOrders(
            resp?.filter((item) => item?.status === OrderStatus.completed),
          );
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
        setOrders(
          resp?.filter((item) => item?.status === OrderStatus.completed),
        );
        setLoading(false);
      });
    }
  }, [CallAPIEndpoint, user?.role]);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  // Build the URL for order details (admin)
  const orderRoute = (orderId: string) => `/all-orders/${orderId}`;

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
          No Completed Orders&nbsp;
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

  return (
    <Box sx={{ maxWidth: isMobile ? 600 : 1200, mx: "auto", p: 2 }}>
      <Typography
        variant="h4"
        component="h1"
        sx={{ mb: 3, fontWeight: "bold" }}
      >
        All Completed Orders
      </Typography>

      <Paper
        elevation={0}
        sx={{
          display: "flex",
          gap: 1,
          p: 1,
          mb: 3,
          border: "1px solid",
          borderColor: "divider",
        }}
      >
        <TextField
          fullWidth
          placeholder="Search all orders"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon color="action" />
              </InputAdornment>
            ),
          }}
          variant="standard"
          sx={{ flex: 1 }}
        />
        <IconButton>
          <FilterIcon />
        </IconButton>
      </Paper>

      <OrdersList
        orders={displayedOrders}
        formatDate={formatDate}
        orderRoute={orderRoute}
      />

      {totalPages > 1 && (
        <Box sx={{ mt: 2, display: "flex", justifyContent: "center" }}>
          <Pagination
            count={totalPages}
            page={currentPage}
            onChange={(event, value) => setCurrentPage(value)}
            color="primary"
          />
        </Box>
      )}
    </Box>
  );
}
