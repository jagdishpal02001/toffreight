"use client";
import { Box, Card, CardContent, Typography, Button } from "@mui/material";
import { WarningAmber as WarningIcon } from "@mui/icons-material";
import { useRouter } from "next/navigation";

interface OrderNotFoundProps {
  orderId?: string;
}

const OrderNotFound: React.FC<OrderNotFoundProps> = ({ orderId }) => {
  const router = useRouter();

  const handleGoBack = () => {
    router.push("/all-orders"); // Adjust this path to your orders listing page
  };

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "60vh",
        p: 2,
      }}
    >
      <Card sx={{ maxWidth: 400, textAlign: "center", p: 2 }}>
        <CardContent>
          <WarningIcon color="error" sx={{ fontSize: 48, mb: 1 }} />
          <Typography variant="h5" gutterBottom>
            Order Not Found
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            We couldn&apos;t find an order with ID: {orderId || "unknown"}. Please check the URL or try again.
          </Typography>
          <Button variant="contained" color="primary" onClick={handleGoBack}>
            Back to Orders
          </Button>
        </CardContent>
      </Card>
    </Box>
  );
};

export default OrderNotFound;
