import React from "react";
import {
  Typography,
  List,
  ListItem,
  ListItemAvatar,
  Avatar,
  ListItemText,
  ListItemSecondaryAction,
  IconButton,
  Stack,
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Paper,
  Chip,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { motion } from "framer-motion";
import { ChevronRight as ChevronRightIcon } from "@mui/icons-material";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { OrderData } from "@/interfaces/orders/Order";

const listItemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: index * 0.1,
      duration: 0.5,
      ease: "easeOut",
    },
  }),
};

export interface OrdersListProps {
  orders: OrderData[];
  formatDate: (date: string) => string;
  /**
   * A function that receives an order ID and returns a URL string.
   * This lets each page decide the correct route.
   */
  orderRoute: (orderId: string) => string;
  pendingPayment?: boolean;
}

export function MobileOrdersView({
  orders,
  formatDate,
  orderRoute,
  pendingPayment,
}: OrdersListProps) {
  return (
    <List sx={{ width: "100%" }}>
      {orders.map((order, index) => (
        <motion.div
          key={order.id}
          variants={listItemVariants}
          initial="hidden"
          animate="visible"
          custom={index}
        >
          <Link
            href={orderRoute(order.id)}
            style={{ textDecoration: "none", color: "inherit" }}
          >
            <ListItem
              sx={{
                mb: 1,
                border: "1px solid",
                borderColor: "divider",
                borderRadius: 1,
                "&:hover": { backgroundColor: "action.hover" },
              }}
            >
              <ListItemAvatar>
                <Avatar src={order.user.profilePicture} alt={order.user.name} />
              </ListItemAvatar>
              <ListItemText
                primary={
                  <Typography variant="subtitle1" sx={{ fontWeight: 500 }}>
                    {order.from} - {order.to}
                  </Typography>
                }
                secondary={
                  <Stack spacing={0.5}>
                    <Typography variant="body2" color="text.secondary">
                      Ordered by <b>{order.user.name}</b>
                    </Typography>
                    {pendingPayment && (
                      <Typography variant="body2" color="text.secondary">
                        Pending Payment{" "}
                        <b className="text-red-500">${order?.actualPrice}</b>
                      </Typography>
                    )}
                    <Typography variant="body2" color="text.secondary">
                      Ordered on <b>{formatDate(order.createdAt)}</b>
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Shipment on <b>{formatDate(order.scheduledDate)}</b>
                    </Typography>
                    <Chip
                      label={order.status}
                      size="small"
                      color={order.status === "Shipped" ? "success" : "default"}
                      sx={{ width: "fit-content" }}
                    />
                  </Stack>
                }
              />
              <ListItemSecondaryAction>
                <IconButton edge="end">
                  <ChevronRightIcon />
                </IconButton>
              </ListItemSecondaryAction>
            </ListItem>
          </Link>
        </motion.div>
      ))}
    </List>
  );
}

export function DesktopOrdersView({
  orders,
  formatDate,
  orderRoute,
  pendingPayment,
}: OrdersListProps) {
  const router = useRouter();
  return (
    <TableContainer component={Paper} elevation={0}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell sx={{ fontWeight: "bold" }}>User</TableCell>
            {pendingPayment && (
              <TableCell sx={{ fontWeight: "bold" }}>Pending Amount</TableCell>
            )}
            <TableCell sx={{ fontWeight: "bold" }}>Order Title</TableCell>
            <TableCell sx={{ fontWeight: "bold" }}>Order Date</TableCell>
            <TableCell sx={{ fontWeight: "bold" }}>Shipment Date</TableCell>
            <TableCell sx={{ fontWeight: "bold" }}>Status</TableCell>
            <TableCell align="right" sx={{ fontWeight: "bold" }}>
              Actions
            </TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {orders.map((order, index) => (
            <motion.tr
              key={order.id}
              variants={listItemVariants}
              initial="hidden"
              animate="visible"
              custom={index}
              onClick={() => router.push(orderRoute(order.id))}
              style={{ cursor: "pointer" }}
            >
              <TableCell>
                <Stack direction="row" spacing={2} alignItems="center">
                  <Avatar
                    src={order.user.profilePicture}
                    alt={order.user.name}
                  />
                  <Typography>{order.user.name}</Typography>
                </Stack>
              </TableCell>
              {pendingPayment && (
                <TableCell>
                  <b className="text-red-500">${order?.actualPrice}</b>
                </TableCell>
              )}
              <TableCell>
                {order.from} - {order.to}
              </TableCell>
              <TableCell>
                {order.createdAt ? formatDate(order.createdAt) : "-"}
              </TableCell>
              <TableCell>
                {order.scheduledDate ? formatDate(order.scheduledDate) : "-"}
              </TableCell>
              <TableCell>
                <Chip
                  label={order.status}
                  size="small"
                  color={order.status === "Shipped" ? "success" : "default"}
                />
              </TableCell>
              <TableCell align="right">
                <IconButton size="small">
                  <ChevronRightIcon />
                </IconButton>
              </TableCell>
            </motion.tr>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

export function OrdersList({
  orders,
  formatDate,
  orderRoute,
  pendingPayment,
}: OrdersListProps) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  return isMobile ? (
    <MobileOrdersView
      orders={orders}
      formatDate={formatDate}
      orderRoute={orderRoute}
      pendingPayment={pendingPayment}
    />
  ) : (
    <DesktopOrdersView
      orders={orders}
      formatDate={formatDate}
      orderRoute={orderRoute}
      pendingPayment={pendingPayment}
    />
  );
}
