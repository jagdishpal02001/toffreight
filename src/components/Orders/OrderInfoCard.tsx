import React from "react";
import {
  Grid,
  Typography,
  TextField,
  InputAdornment,
  Select,
  MenuItem,
  Paper,
  SelectChangeEvent,
} from "@mui/material";
import { motion, MotionProps } from "framer-motion";
import { OrderData } from "@/interfaces/orders/Order";

interface OrderInfoCardProps {
  orderData: OrderData;
  newActualPrice?: number | null;
  newStatus?: string;
  fadeInUp: MotionProps;
  handleInputChange?: (
    e:
      | React.ChangeEvent<HTMLInputElement | { name?: string; value: unknown }>
      | SelectChangeEvent<string>,
    child?: React.ReactNode
  ) => void;
  statusOptions?: string[] | null;
}

const OrderInfoCard: React.FC<OrderInfoCardProps> = ({
  orderData,
  newActualPrice,
  newStatus,
  fadeInUp,
  handleInputChange,
  statusOptions = null,
}) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <motion.div {...fadeInUp}>
      <Paper elevation={3} sx={{ p: 4, borderRadius: 2, height: "100%" }}>
        <Grid container spacing={3}>
          <Grid item xs={12} sm={6}>
            <Typography variant="caption" color="text.secondary">
              Order ID
            </Typography>
            <Typography variant="body1" fontWeight={500}>
              {orderData.id}
            </Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography variant="caption" color="text.secondary">
              Ordered On
            </Typography>
            <Typography variant="body1" fontWeight={500}>
              {formatDate(orderData.createdAt || "")}
            </Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography variant="caption" color="text.secondary">
              Shipment Date
            </Typography>
            <Typography variant="body1" fontWeight={500}>
              {formatDate(orderData.scheduledDate || "")}
            </Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography variant="caption" color="text.secondary">
              Order From
            </Typography>
            <Typography variant="body1" fontWeight={500}>
              {orderData.from}
            </Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography variant="caption" color="text.secondary">
              Order To
            </Typography>
            <Typography variant="body1" fontWeight={500}>
              {orderData.to}
            </Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography variant="caption" color="text.secondary">
              Container Type
            </Typography>
            <Typography variant="body1" fontWeight={500}>
              {orderData.containerType}
            </Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography variant="caption" color="text.secondary">
              Provider Name
            </Typography>
            <Typography variant="body1" fontWeight={500}>
              {orderData.provider}
            </Typography>
          </Grid>
          {/* Editable Fields */}
          {statusOptions ? (
            <>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Actual Price"
                  name="actualPrice"
                  type="number"
                  value={newActualPrice ?? ""}
                  onChange={(e) => handleInputChange?.(e)}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">$</InputAdornment>
                    ),
                  }}
                  variant="outlined"
                  size="small"
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <Select
                  fullWidth
                  name="status"
                  value={newStatus}
                  onChange={(e, child) => handleInputChange?.(e, child)}
                  variant="outlined"
                  size="small"
                >
                  {statusOptions.map((status) => (
                    <MenuItem key={status} value={status}>
                      {status.replace("_", " ")}
                    </MenuItem>
                  ))}
                </Select>
              </Grid>
            </>
          ) : (
            <>
              <Grid item xs={12} sm={6}>
                <Typography variant="caption" color="text.secondary">
                  Price
                </Typography>
                <Typography variant="body1" fontWeight={500}>
                  {orderData.actualPrice || "Price yet to be decided"}
                </Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography variant="caption" color="text.secondary">
                  Current Status
                </Typography>
                <Typography variant="body1" fontWeight={500}>
                  {orderData.status}
                </Typography>
              </Grid>
            </>
          )}
        </Grid>
      </Paper>
    </motion.div>
  );
};

export default OrderInfoCard;
