"use client";
import React, { useState, useEffect, useContext } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TextField,
  Select,
  MenuItem,
  Button,
  Modal,
  Typography,
  IconButton,
  CircularProgress,
  Card,
  CardContent,
  useMediaQuery,
} from "@mui/material";
import CheckIcon from "@mui/icons-material/Check";
import ApiContext from "@/contexts/APIContext/ApiContext";
import { APIEndpoints } from "@/Helpers/Constants";
import { toast } from "react-toastify";

interface Query {
  id: string;
  fullName: string;
  companyName?: string;
  email: string;
  mobile: string;
  message: string;
  serviceType: string;
  status: "resolved" | "pending";
}

const UserQueriesTable: React.FC = () => {
  const [queries, setQueries] = useState<Query[]>([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [page, setPage] = useState(1);
  const [openModal, setOpenModal] = useState(false);
  const [selectedMessage, setSelectedMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const { CallAPIEndpoint } = useContext(ApiContext);

  const rowsPerPage = 10;
  const isMobile = useMediaQuery("(max-width:600px)");

  useEffect(() => {
    CallAPIEndpoint({
      method: "GET",
      name: APIEndpoints.getAllUserQurey,
      useAuth: true,
    })
      .then((data: Query[]) => {
        setQueries(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error(error);
        setLoading(false);
      });
  }, [CallAPIEndpoint]);

  const handleMarkResolved = async (id: string) => {
    CallAPIEndpoint({
      method: "PATCH",
      name: APIEndpoints.updateUserQuery,
      useAuth: true,
      urlExt: `/${id}`,
    }).then(() => {
      setQueries((prev) =>
        prev.map((q) => (q.id === id ? { ...q, status: "resolved" } : q)),
      );
      toast.success("Query marked as resolved Successfully");
    });
  };

  const handleOpenModal = (message: string) => {
    setSelectedMessage(message);
    setOpenModal(true);
  };

  const filteredQueries = queries.filter((q) => {
    const matchesSearch = Object.values(q)
      .join(" ")
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchesStatus = statusFilter ? q.status === statusFilter : true;
    return matchesSearch && matchesStatus;
  });

  const totalPages = Math.ceil(filteredQueries.length / rowsPerPage);
  const paginatedQueries = filteredQueries.slice(
    (page - 1) * rowsPerPage,
    page * rowsPerPage,
  );

  return (
    <div style={{ padding: "16px", backgroundColor: "#f5f5f5", color: "#000" }}>
      <div
        style={{
          marginBottom: "16px",
          display: "flex",
          flexWrap: "wrap",
          gap: "16px",
        }}
      >
        <TextField
          label="Search"
          variant="outlined"
          size="small"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          style={{ backgroundColor: "#fff", borderRadius: "4px" }}
        />
        <Select
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value);
            setPage(1);
          }}
          displayEmpty
          size="small"
          style={{ backgroundColor: "#fff", borderRadius: "4px" }}
        >
          <MenuItem value="">All Status</MenuItem>
          <MenuItem value="pending">Pending</MenuItem>
          <MenuItem value="resolved">Resolved</MenuItem>
        </Select>
      </div>
      {loading ? (
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            minHeight: "200px",
          }}
        >
          <CircularProgress />
        </div>
      ) : isMobile ? (
        <div>
          {paginatedQueries.map((q) => (
            <Card
              key={q.id}
              style={{
                marginBottom: "16px",
                borderRadius: "8px",
                backgroundColor: "#fff",
                color: "#000",
              }}
            >
              <CardContent>
                <Typography variant="subtitle1">
                  <strong>Full Name:</strong> {q.fullName}
                </Typography>
                <Typography variant="subtitle1">
                  <strong>Company Name:</strong> {q.companyName}
                </Typography>
                <Typography variant="subtitle1">
                  <strong>Email:</strong> {q.email}
                </Typography>
                <Typography variant="subtitle1">
                  <strong>Mobile:</strong> {q.mobile}
                </Typography>
                <Typography variant="subtitle1">
                  <strong>Service Type:</strong> {q.serviceType}
                </Typography>
                <Typography variant="subtitle1">
                  <strong>Status:</strong> {q.status}
                </Typography>
                <Typography variant="subtitle1">
                  <strong>Message:</strong>{" "}
                  {q.message.length > 30 ? (
                    <Button
                      variant="outlined"
                      size="small"
                      onClick={() => handleOpenModal(q.message)}
                    >
                      View
                    </Button>
                  ) : (
                    q.message
                  )}
                </Typography>
                {q.status === "pending" && (
                  <IconButton
                    onClick={() => handleMarkResolved(q.id)}
                    style={{ color: "green" }}
                  >
                    <CheckIcon />
                  </IconButton>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <TableContainer
          component={Paper}
          style={{ backgroundColor: "#fff", borderRadius: "8px" }}
        >
          <Table>
            <TableHead>
              <TableRow>
                <TableCell sx={{ fontWeight: "bold" }}>Full Name</TableCell>
                <TableCell sx={{ fontWeight: "bold" }}>Company Name</TableCell>
                <TableCell sx={{ fontWeight: "bold" }}>Email</TableCell>
                <TableCell sx={{ fontWeight: "bold" }}>Mobile</TableCell>
                <TableCell sx={{ fontWeight: "bold" }}>Service Type</TableCell>
                <TableCell sx={{ fontWeight: "bold" }}>Status</TableCell>
                <TableCell sx={{ fontWeight: "bold" }}>Message</TableCell>
                <TableCell sx={{ fontWeight: "bold" }}>Action</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {paginatedQueries.map((q) => (
                <TableRow key={q.id}>
                  <TableCell>{q.fullName}</TableCell>
                  <TableCell>{q.companyName}</TableCell>
                  <TableCell>{q.email}</TableCell>
                  <TableCell>{q.mobile}</TableCell>
                  <TableCell>{q.serviceType}</TableCell>
                  <TableCell>{q.status}</TableCell>
                  <TableCell>
                    {q.message.length > 30 ? (
                      <Button
                        variant="outlined"
                        size="small"
                        onClick={() => handleOpenModal(q.message)}
                      >
                        View
                      </Button>
                    ) : (
                      q.message
                    )}
                  </TableCell>
                  <TableCell>
                    {q.status === "pending" && (
                      <IconButton
                        onClick={() => handleMarkResolved(q.id)}
                        style={{ color: "green" }}
                      >
                        <CheckIcon />
                      </IconButton>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
      <div
        style={{
          marginTop: "16px",
          display: "flex",
          justifyContent: "center",
          gap: "8px",
          flexWrap: "wrap",
        }}
      >
        <Button
          variant="contained"
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
        >
          Prev
        </Button>
        <span>
          Page {page} of {totalPages}
        </span>
        <Button
          variant="contained"
          disabled={page === totalPages}
          onClick={() => setPage(page + 1)}
        >
          Next
        </Button>
      </div>
      <Modal open={openModal} onClose={() => setOpenModal(false)}>
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            backgroundColor: "#fff",
            color: "#000",
            padding: "16px",
            borderRadius: "8px",
            maxWidth: "90%",
            maxHeight: "80%",
            overflow: "auto",
          }}
        >
          <Typography variant="h6">Full Message</Typography>
          <Typography variant="body1" style={{ marginTop: "8px" }}>
            {selectedMessage}
          </Typography>
          <Button
            onClick={() => setOpenModal(false)}
            style={{ marginTop: "16px" }}
            variant="contained"
          >
            Close
          </Button>
        </div>
      </Modal>
    </div>
  );
};

export default UserQueriesTable;
