"use client";

import React, { useEffect, useState, useContext } from "react";
import {
  Box,
  CircularProgress,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  Avatar,
  useTheme,
  useMediaQuery,
  Card,
  CardContent,
  Grid,
  TextField,
  TablePagination,
  IconButton,
  InputAdornment,
  Button,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import ClearIcon from "@mui/icons-material/Clear";
import { useRouter } from "next/navigation";
import ApiContext from "@/contexts/APIContext/ApiContext";
import { APIEndpoints } from "@/Helpers/Constants";
// import BackButton from "@/components/HelperComponents/BackButton";

// Define the User interface with the required fields.
interface User {
  id: string | number;
  name: string;
  email: string;
  mobileNumber: string | number;
  country: string;
  companyName: string;
  profilePicture: string;
  createdAt: string;
}

const AllUsersPage: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const { CallAPIEndpoint } = useContext(ApiContext);
  const router = useRouter();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  // Search and pagination states
  const [searchQuery, setSearchQuery] = useState("");
  const [page, setPage] = useState(0);
  const rowsPerPage = 10;

  useEffect(() => {
    setLoading(true);
    // Adjust APIEndpoints.getUsers to match your endpoint.
    CallAPIEndpoint({
      name: APIEndpoints.getAllUsers,
      method: "GET",
      useAuth: true,
    })
      .then((resp: User[]) => {
        setUsers(resp);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [CallAPIEndpoint]);

  // Handle search field changes
  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(event.target.value);
    setPage(0); // Reset page to first when search query changes
  };

  const clearSearch = () => {
    setSearchQuery("");
    setPage(0);
  };

  // Filter users based on search query (order id, name, email, mobile)
  const filteredUsers = users.filter((user) => {
    const query = searchQuery.toLowerCase();
    return (
      String(user.id ?? "")
        .toLowerCase()
        .includes(query) ||
      String(user.name ?? "")
        .toLowerCase()
        .includes(query) ||
      String(user.email ?? "")
        .toLowerCase()
        .includes(query) ||
      String(user.mobileNumber ?? "")
        .toLowerCase()
        .includes(query)
    );
  });

  // Determine users for the current page
  const paginatedUsers = filteredUsers.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage,
  );

  const handleChangePage = (
    event: React.MouseEvent<HTMLButtonElement> | null,
    newPage: number,
  ) => {
    setPage(newPage);
  };

  const formatDate = (dateStr: string) => {
    if (!dateStr) return "-";
    const date = new Date(dateStr);
    return date.toLocaleDateString();
  };

  if (loading) {
    return (
      <Box
        sx={{
          minHeight: "50vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  // Common hover styles (black background with white text)
  const hoverStyles = {
    cursor: "pointer",
  };

  if (isMobile) {
    // Mobile view: Render each user as a card.
    return (
      <Box sx={{ p: 2, maxWidth: 600, mx: "auto" }}>
        <Typography variant="h4" gutterBottom>
          {/* <BackButton/> */}
          All Users
        </Typography>
        <TextField
          fullWidth
          placeholder="Search by Order ID, Name, Email, Mobile"
          value={searchQuery}
          onChange={handleSearchChange}
          variant="outlined"
          size="small"
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
            endAdornment: searchQuery && (
              <InputAdornment position="end">
                <IconButton onClick={clearSearch}>
                  <ClearIcon />
                </IconButton>
              </InputAdornment>
            ),
          }}
          sx={{ mb: 2 }}
        />
        <Grid container spacing={2}>
          {paginatedUsers.length > 0 ? (
            paginatedUsers.map((user, index) => (
              <Grid item xs={12} key={user.id}>
                <Card
                  variant="outlined"
                  sx={{ borderRadius: 2, ...hoverStyles }}
                  onClick={() => router.push(`/users/${user.id}`)}
                >
                  <CardContent>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        mb: 1,
                        justifyContent: "space-between",
                      }}
                    >
                      <Typography variant="subtitle2">
                        {page * rowsPerPage + index + 1}.
                      </Typography>
                      <Avatar
                        src={user.profilePicture}
                        alt={String(user.name)}
                        sx={{ width: 56, height: 56 }}
                      />
                    </Box>
                    <Typography variant="h6" color="text.primary">
                      {user.name}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Email: {user.email}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Mobile: {user.mobileNumber}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Country: {user.country}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Company: {user.companyName}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Joined: {formatDate(user.createdAt)}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))
          ) : (
            <Grid item xs={12}>
              <Typography variant="body1">No users found.</Typography>
            </Grid>
          )}
        </Grid>
        {/* Mobile Pagination Controls */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mt: 2,
          }}
        >
          <Button
            variant="contained"
            onClick={() => setPage((prev) => Math.max(prev - 1, 0))}
            disabled={page === 0}
          >
            Previous
          </Button>
          <Typography variant="body2">
            Page {page + 1} of {Math.ceil(filteredUsers.length / rowsPerPage)}
          </Typography>
          <Button
            variant="contained"
            onClick={() =>
              setPage((prev) =>
                prev + 1 < Math.ceil(filteredUsers.length / rowsPerPage)
                  ? prev + 1
                  : prev,
              )
            }
            disabled={page + 1 >= Math.ceil(filteredUsers.length / rowsPerPage)}
          >
            Next
          </Button>
        </Box>
      </Box>
    );
  }

  // Desktop view: Render users in a table.
  return (
    <Box sx={{ p: 2, maxWidth: 1200, mx: "auto" }}>
      <Typography variant="h4" gutterBottom>
        All Users
      </Typography>
      <TextField
        fullWidth
        placeholder="Search by Order ID, Name, Email, Mobile"
        value={searchQuery}
        onChange={handleSearchChange}
        variant="outlined"
        size="small"
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon />
            </InputAdornment>
          ),
          endAdornment: searchQuery && (
            <InputAdornment position="end">
              <IconButton onClick={clearSearch}>
                <ClearIcon />
              </IconButton>
            </InputAdornment>
          ),
        }}
        sx={{ mb: 2 }}
      />
      <TableContainer component={Paper} sx={{ mt: 2, borderRadius: 2 }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell sx={{ fontWeight: "bold" }}>S.No</TableCell>
              <TableCell sx={{ fontWeight: "bold" }}>User ID</TableCell>
              <TableCell sx={{ fontWeight: "bold" }}>Profile</TableCell>
              <TableCell sx={{ fontWeight: "bold" }}>Name</TableCell>
              <TableCell sx={{ fontWeight: "bold" }}>Email</TableCell>
              <TableCell sx={{ fontWeight: "bold" }}>Mobile Number</TableCell>
              <TableCell sx={{ fontWeight: "bold" }}>Country</TableCell>
              <TableCell sx={{ fontWeight: "bold" }}>Company Name</TableCell>
              <TableCell sx={{ fontWeight: "bold" }}>Joined</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {paginatedUsers.length > 0 ? (
              paginatedUsers.map((user, index) => (
                <TableRow
                  key={user.id}
                  hover
                  sx={hoverStyles}
                  onClick={() => router.push(`/users/${user.id}`)}
                >
                  <TableCell>{page * rowsPerPage + index + 1}</TableCell>
                  <TableCell>{user.id}</TableCell>
                  <TableCell>
                    <Avatar src={user.profilePicture} alt={String(user.name)} />
                  </TableCell>
                  <TableCell>{user.name}</TableCell>
                  <TableCell>{user.email}</TableCell>
                  <TableCell>{user.mobileNumber}</TableCell>
                  <TableCell>{user.country}</TableCell>
                  <TableCell>{user.companyName}</TableCell>
                  <TableCell>{formatDate(user.createdAt)}</TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={9} align="center">
                  No users found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
      {/* Desktop Pagination */}
      <TablePagination
        component="div"
        count={filteredUsers.length}
        page={page}
        onPageChange={handleChangePage}
        rowsPerPage={rowsPerPage}
        rowsPerPageOptions={[rowsPerPage]}
      />
    </Box>
  );
};

export default AllUsersPage;
