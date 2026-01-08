// SearchResults.tsx
"use client";

import React from "react";
import {
  Container,
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  IconButton,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Divider,
  Avatar,
} from "@mui/material";
import InfoIcon from "@mui/icons-material/Info";
import RoomIcon from "@mui/icons-material/Room";
import DirectionsBoatIcon from "@mui/icons-material/DirectionsBoat";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import FileCopyIcon from "@mui/icons-material/FileCopy";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

export interface SearchResultsType {
  data: {
    rates: Array<{
      general: {
        alternative: boolean;
        expired: boolean;
        totalTransitTime: number;
        totalCurrency: string;
        totalPrice: number;
        queryShippingType: string;
      };
      points: Array<{
        provider: string;
        providerLogo?: string;
        location: {
          name: string;
          country: string;
        };
      }>;
    }>;
  };
}

interface SearchResultsProps {
  data: SearchResultsType["data"];
  generateOrder: (provider: string, price: number) => Promise<void>;
  selectedUserId?: string;
}

interface RouteCardProps {
  rate: SearchResultsType["data"]["rates"][0];
  generateOrder: (provider: string, price: number) => Promise<void>;
  selectedUserId?: string;
}

export default function SearchResults({
  data,
  generateOrder,
  selectedUserId,
}: SearchResultsProps) {
  const [sortBy, setSortBy] = React.useState("recommended");

  const directRoutes = data?.rates?.filter((rate) => !rate?.general?.alternative);
  const alternativeRoutes = data?.rates?.filter((rate) => rate?.general?.alternative);

  function RouteCard({ rate, generateOrder }: RouteCardProps) {
    return (
      <Card
        variant="outlined"
        sx={{
          borderRadius: 2,
          transition: "all 0.3s",
          "&:hover": { borderColor: "primary.light", boxShadow: 3 },
        }}
      >
        <CardContent>
          <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
            <Box display="flex" alignItems="center" gap={2}>
              <Avatar
                src={rate.points?.[1]?.providerLogo || "/placeholder.svg"}
                alt={rate.points?.[1]?.provider}
                sx={{ width: 48, height: 48 }}
              />
              <Box>
                <Typography variant="h6">{rate.points?.[1]?.provider}</Typography>
                {rate.general.expired && (
                  <Typography
                    variant="caption"
                    color="error"
                    sx={{
                      backgroundColor: "error.light",
                      px: 1,
                      py: 0.25,
                      borderRadius: 1,
                    }}
                  >
                    Expired
                  </Typography>
                )}
              </Box>
            </Box>
            <Box display="flex" alignItems="center" gap={2}>
              <Box display="flex" alignItems="center" gap={1}>
                <DirectionsBoatIcon fontSize="small" />
                <Typography variant="body2" fontWeight={500}>
                  {rate?.general?.queryShippingType}
                </Typography>
              </Box>
              <Box display="flex" alignItems="center" gap={1}>
                <AccessTimeIcon fontSize="small" />
                <Typography variant="body2" fontWeight={500}>
                  {rate.general.totalTransitTime} days
                </Typography>
              </Box>
              <IconButton size="small">
                <FileCopyIcon fontSize="small" />
              </IconButton>
              <IconButton size="small">
                <ExpandMoreIcon fontSize="small" />
              </IconButton>
            </Box>
          </Box>

          <Divider sx={{ mb: 2 }} />

          <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
            <Box display="flex" gap={4}>
              <Box display="flex" alignItems="center" gap={1}>
                <RoomIcon fontSize="small" />
                <Box>
                  <Typography variant="body2" fontWeight={500}>
                    {rate.points[0].location.name}
                  </Typography>
                  <Typography variant="caption" color="textSecondary">
                    {rate.points[0].location.country}
                  </Typography>
                </Box>
              </Box>
              <Box display="flex" alignItems="center" gap={1}>
                <RoomIcon fontSize="small" />
                <Box>
                  <Typography variant="body2" fontWeight={500}>
                    {rate.points[1].location.name}
                  </Typography>
                  <Typography variant="caption" color="textSecondary">
                    {rate.points[1].location.country}
                  </Typography>
                </Box>
              </Box>
            </Box>
          </Box>

          <Box display="flex" justifyContent="flex-end">
            <Button
              variant="contained"
              sx={{ borderRadius: "10px", backgroundColor: "black" }}
              onClick={() => {
                generateOrder(rate.points?.[0].provider, rate.general.totalPrice);
              }}
            >
              Request Quote
            </Button>
          </Box>

          <Box mt={3} position="relative">
            <Divider sx={{ borderColor: "primary.light", borderWidth: 2 }} />
            <Box position="absolute" top="-8px" left="0">
              <Box
                sx={{
                  width: 16,
                  height: 16,
                  bgcolor: "primary.main",
                  borderRadius: "50%",
                  border: "2px solid white",
                }}
              />
            </Box>
            <Box position="absolute" top="-8px" right="0">
              <Box
                sx={{
                  width: 16,
                  height: 16,
                  bgcolor: "primary.main",
                  borderRadius: "50%",
                  border: "2px solid white",
                }}
              />
            </Box>
          </Box>
        </CardContent>
      </Card>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Box display="flex" alignItems="center" gap={1}>
          <InfoIcon color="primary" fontSize="small" />
          <Typography variant="caption" color="textSecondary">
            Rates are subject to change. Terms and conditions apply.
          </Typography>
        </Box>
        <Box display="flex" alignItems="center" gap={1}>
          <Typography variant="body2" color="textSecondary">
            Sort by
          </Typography>
          <FormControl size="small">
            <InputLabel id="sort-by-label">Sort by</InputLabel>
            <Select
              labelId="sort-by-label"
              id="sort-by"
              value={sortBy}
              label="Sort by"
              onChange={(e) => setSortBy(e.target.value)}
            >
              <MenuItem value="recommended">Recommended</MenuItem>
              <MenuItem value="transit">Transit Time</MenuItem>
            </Select>
          </FormControl>
        </Box>
      </Box>

      <Box display="flex" flexDirection="column" gap={3}>
        {directRoutes?.map((rate, index) => (
          <RouteCard key={index} rate={rate} generateOrder={generateOrder} selectedUserId={selectedUserId} />
        ))}
      </Box>

      {alternativeRoutes?.length > 0 && (
        <Box mt={4}>
          <Typography
            variant="subtitle2"
            color="textSecondary"
            sx={{ textTransform: "uppercase", letterSpacing: 1 }}
          >
            Routes via alternative points
          </Typography>
          <Box display="flex" flexDirection="column" gap={3} mt={2}>
            {alternativeRoutes?.map((rate, index) => (
              <RouteCard key={index} rate={rate} generateOrder={generateOrder} selectedUserId={selectedUserId} />
            ))}
          </Box>
        </Box>
      )}
    </Container>
  );
}
