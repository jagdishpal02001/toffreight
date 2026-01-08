import React from "react";
import { Box, Typography } from "@mui/material";
import {
  LocalShipping,
  Assignment,
  Description,
  CheckCircle,
} from "@mui/icons-material";
import PendingIcon from "@mui/icons-material/Pending";

interface OrderJourneyProps {
  currentStatus: string;
}

const OrderJourney: React.FC<OrderJourneyProps> = ({ currentStatus }) => {
  const steps = [
    "pending",
    "approve",
    "document_pending",
    "ready",
    "completed",
  ];
  const activeIndex = steps.indexOf(currentStatus);
  const icons: { [key: string]: React.ReactElement } = {
    pending: <PendingIcon />,
    approve: <Assignment />,
    document_pending: <Description />,
    ready: <LocalShipping />,
    completed: <CheckCircle />,
  };

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        mt: 4,
        px: 2,
        mb: 5,
      }}
    >
      {steps.map((step, index) => {
        const isCompleted = index < activeIndex;
        const isActive = index === activeIndex;
        return (
          <React.Fragment key={step}>
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
              }}
            >
              <Box
                sx={{
                  width: 60,
                  height: 60,
                  borderRadius: "50%",
                  bgcolor: isCompleted || isActive ? "black" : "#e3e1e8",
                  color: isCompleted || isActive ? "#e3e1e8" : "black",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "1.8rem",
                  border: isActive ? "4px solid" : "none",
                  borderColor: isActive ? "black" : "transparent",
                }}
              >
                {icons[step]}
              </Box>
              <Typography
                variant="caption"
                sx={{ mt: 1, textTransform: "capitalize", color: "black" }}
              >
                {step.replace("_", " ")}
              </Typography>
            </Box>
            {index !== steps.length - 1 && (
              <Box
                sx={{
                  flex: 1,
                  height: 4,
                  bgcolor: index < activeIndex ? "black" : "#e3e1e8",
                  mx: 1,
                }}
              />
            )}
          </React.Fragment>
        );
      })}
    </Box>
  );
};

export default OrderJourney;
