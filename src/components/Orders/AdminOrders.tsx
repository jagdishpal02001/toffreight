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
} from "@mui/material";
import {
  Search as SearchIcon,
  FilterList as FilterIcon,
} from "@mui/icons-material";
import { useTheme } from "@mui/material";
import useMediaQuery from "@mui/material/useMediaQuery";
import ApiContext from "@/contexts/APIContext/ApiContext";
import { APIEndpoints, OrderStatus } from "@/Helpers/Constants";
import { OrderData } from "@/interfaces/orders/Order";
import { OrdersList } from "./OrdersList";

export default function AdminOrders() {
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
    CallAPIEndpoint({
      method: "GET",
      name: APIEndpoints.getAllAdminOrders,
      useAuth: true,
    }).then((resp: OrderData[]) => {
      setOrders(
        resp?.filter(
          (item) =>
            item?.status !== OrderStatus.completed &&
            item?.status !== OrderStatus.cancel,
        ),
      );
      setLoading(false);
    });
  }, [CallAPIEndpoint]);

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

  return (
    <Box sx={{ maxWidth: isMobile ? 600 : 1200, mx: "auto", p: 2 }}>
      <Typography
        variant="h4"
        component="h1"
        sx={{ mb: 3, fontWeight: "bold" }}
      >
        All Orders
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
