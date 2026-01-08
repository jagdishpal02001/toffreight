"use client"

import { useEffect, useState, useContext } from "react"
import { motion } from "framer-motion"
import {
  Box,
  Typography,
  TextField,
  InputAdornment,
  IconButton,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  ListItemSecondaryAction,
  Avatar,
  Chip,
  Paper,
  Stack,
  useMediaQuery,
  useTheme,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  CircularProgress,
  Pagination,
} from "@mui/material"
import { Search as SearchIcon, FilterList as FilterIcon, ChevronRight as ChevronRightIcon } from "@mui/icons-material"
import ApiContext from "@/contexts/APIContext/ApiContext"
import { APIEndpoints } from "@/Helpers/Constants"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { OrderData } from "@/interfaces/orders/Order"
// Define a motion-enhanced TableRow
const MotionTableRow = motion(TableRow)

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
}

// Mobile view component with hover effect
export function MobileView({ orders, formatDate }: { orders: OrderData[]; formatDate: (date: string) => string }) {
  return (
    <List sx={{ width: "100%" }}>
      {orders.map((order, index) => (
        <motion.div key={order.id} variants={listItemVariants} initial="hidden" animate="visible" custom={index}>
          <Link href={`/all-orders/${order.id}`} style={{ textDecoration: "none", color: "inherit" }}>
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
                  <Typography variant="subtitle1" sx={{ fontWeight: "medium" }}>
                    {order.from} - {order.to}
                  </Typography>
                }
                secondary={
                  <Stack spacing={0.5}>
                    <Typography variant="body2" color="text.secondary">
                      Ordered by {order.user.name}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Ordered on {formatDate(order.createdAt)}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Shipment on {formatDate(order.scheduledDate)}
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
  )
}

// Desktop view component with hover effect on rows
export function DesktopView({ orders, formatDate }: { orders: OrderData[]; formatDate: (date: string) => string }) {
  const router = useRouter();
  return (
    <TableContainer component={Paper} elevation={0}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>User</TableCell>
            <TableCell>Order Title</TableCell>
            <TableCell>Order Date</TableCell>
            <TableCell>Shipment Date</TableCell>
            <TableCell>Status</TableCell>
            <TableCell align="right">Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {orders.map((order, index) => (
            <MotionTableRow
              key={order.id}
              variants={listItemVariants}
              initial="hidden"
              animate="visible"
              custom={index}
              sx={{
                "&:hover": { backgroundColor: "action.hover" },
                cursor: "pointer",
                textDecoration: "none",
              }}
              onClick={() => router.push(`/all-orders/${order.id}`)} 
            >
              <TableCell>
                <Stack direction="row" spacing={2} alignItems="center">
                  <Avatar src={order.user.profilePicture} alt={order.user.name} />
                  <Typography>{order.user.name}</Typography>
                </Stack>
              </TableCell>
              <TableCell>
                {order.from} - {order.to}
              </TableCell>
              <TableCell>{order.createdAt ? formatDate(order.createdAt) : "-"}</TableCell>
              <TableCell>{order.scheduledDate ? formatDate(order.scheduledDate) : "-"}</TableCell>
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
            </MotionTableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  )
}

export default function AdminOrders() {
  const [searchQuery, setSearchQuery] = useState("")
  const [orders, setOrders] = useState<OrderData[]>([])
  const [loading, setLoading] = useState(true)
  const [currentPage, setCurrentPage] = useState(1)
  const entriesPerPage = 10
  const { CallAPIEndpoint } = useContext(ApiContext)
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down("md"))

  // Compute pagination
  const totalPages = Math.ceil(orders.length / entriesPerPage)
  const displayedOrders = orders.slice((currentPage - 1) * entriesPerPage, currentPage * entriesPerPage)

  useEffect(() => {
    setLoading(true)
    CallAPIEndpoint({
      method: "GET",
      name: APIEndpoints.getAllAdminOrders,
      useAuth: true,
    }).then((resp: OrderData[]) => {
      setOrders(resp)
      setLoading(false)
    })
  }, [CallAPIEndpoint])

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      day: "numeric",
      month: "long",
      year: "numeric",
    })
  }

  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "50vh" }}>
        <CircularProgress />
      </Box>
    )
  }

  return (
    <Box sx={{ maxWidth: isMobile ? 600 : 1200, mx: "auto", p: 2 }}>
      <Typography variant="h4" component="h1" sx={{ mb: 3, fontWeight: "bold" }}>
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

      {isMobile ? (
        <MobileView orders={displayedOrders} formatDate={formatDate} />
      ) : (
        <DesktopView orders={displayedOrders} formatDate={formatDate} />
      )}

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
  )
}
