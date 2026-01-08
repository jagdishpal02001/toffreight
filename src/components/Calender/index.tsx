"use client"

import React from "react"
import { useRouter } from "next/navigation"
import FullCalendar from "@fullcalendar/react"
import dayGridPlugin from "@fullcalendar/daygrid"
import interactionPlugin from "@fullcalendar/interaction"
import type { EventClickArg } from "@fullcalendar/core"
import { Box, Typography, useTheme, useMediaQuery } from "@mui/material"

interface OrderData {
  id: string
  from: string
  to: string
  status: string
  scheduledDate: string
}

interface FullCalendarOrdersProps {
  orders: OrderData[]
}

const FullCalendarOrders: React.FC<FullCalendarOrdersProps> = ({ orders }) => {
  const router = useRouter()
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"))

  const events = orders.map((order) => ({
    id: order.id,
    title: `${order.from} → ${order.to}`,
    start: order.scheduledDate,
    extendedProps: {
      status: order.status,
    },
  }))

  const handleEventClick = (clickInfo: EventClickArg) => {
    router.push(`/orders/${clickInfo.event.id}`)
  }

  // Conditionally set headerToolbar configuration based on screen size.
  const headerToolbar = isMobile
    ? {
        left: "prev",
        center: "title",
        right: "next",
      }
    : {
        left: "prev,next today",
        center: "title",
        right: "dayGridMonth,dayGridWeek,dayGridDay",
      }

  return (
    <Box
      sx={{
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        p: { xs: 1, sm: 2 },
      }}
    >
      <Typography
        variant="h4"
        sx={{
          mb: { xs: 1, sm: 2 },
          textAlign: "center",
          fontWeight: "bold",
        }}
      >
        Order Calendar
      </Typography>
      <Box sx={{ flex: 1, "& .fc": { height: isMobile ? "auto" : "100%" } }}>
        <FullCalendar
          plugins={[dayGridPlugin, interactionPlugin]}
          initialView="dayGridMonth"
          height={isMobile ? "auto" : "100%"}
          events={events}
          eventClick={handleEventClick}
          headerToolbar={headerToolbar}
          eventContent={(eventInfo) => (
            <Box
              sx={{
                backgroundColor: theme.palette.primary.main,
                color: theme.palette.primary.contrastText,
                p: "2px 4px",
                borderRadius: "4px",
                fontSize: "0.8rem",
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              <Typography variant="caption" sx={{ fontWeight: "bold" }}>
                {eventInfo.timeText}
              </Typography>
              <Typography variant="caption" sx={{ ml: 1 }}>
                {eventInfo.event.title}
              </Typography>
            </Box>
          )}
        />
      </Box>
    </Box>
  )
}

export default FullCalendarOrders
