"use client";
import { useContext, useEffect, useState } from "react";
import ApiContext from "@/contexts/APIContext/ApiContext";
import { APIEndpoints } from "@/Helpers/Constants";
import DocumentRow from "./DocumentRow";
import {
  Box,
  Paper,
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Typography,
  Grid,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { AxiosProgressEvent } from "axios";
import { DocumentItemInterface } from "@/interfaces/documents/Documents";

interface DocumentsResponse {
  user?: DocumentItemInterface[];
  order?: DocumentItemInterface[];
}

interface DocumentsTableProps {
  userId: string;
}

const DocumentsTable: React.FC<DocumentsTableProps> = ({ userId }) => {
  const { CallAPIEndpoint } = useContext(ApiContext);
  const [kycDocs, setKycDocs] = useState<DocumentItemInterface[]>([]);
  const [orderDocs, setOrderDocs] = useState<DocumentItemInterface[]>([]);

  useEffect(() => {
    CallAPIEndpoint({
      name: APIEndpoints.getDocuments,
      method: "GET",
      urlExt: `/${userId}`,
      useAuth: true,
    })
      .then((resp: DocumentsResponse) => {
        setKycDocs(resp.user || []);
        setOrderDocs(resp.order || []);
      })
      .catch((err) => console.log(err));
  }, [CallAPIEndpoint, userId]);

  function UploadDocument(doc: File, documentType: string, docFor: "user" | "order") {
    const formData = new FormData();
    formData.append("file", doc);
    formData.append("documentType", documentType);
    formData.append("documentFor", docFor);
    CallAPIEndpoint({
      name: APIEndpoints.postDocuments,
      data: formData,
      method: "POST",
      urlExt: `/${userId}`,
      useAuth: true,
      onUploadProgress: (progressEvent: AxiosProgressEvent) => {
        const progress = Math.round((progressEvent.loaded * 100) / progressEvent.total);
        const updateDocs = (docs: DocumentItemInterface[]) =>
          docs.map((item) =>
            item.documentType === documentType ? { ...item, uploadProgress: progress } : item
          );
        if (docFor === "user") {
          setKycDocs((prev) => updateDocs(prev));
        } else {
          setOrderDocs((prev) => updateDocs(prev));
        }
      },
    })
      .then((uploadResp: { url: string }) => {
        const dateString = new Date().toISOString();
        const updateDocs = (docs: DocumentItemInterface[]) =>
          docs.map((item) =>
            item.documentType === documentType
              ? {
                  ...item,
                  createdAt: dateString,
                  updatedAt: dateString,
                  documentUrl: uploadResp.url,
                  uploadProgress: 0,
                  isEditing: false,
                }
              : item
          );
        if (docFor === "user") {
          setKycDocs((prev) => updateDocs(prev));
        } else {
          setOrderDocs((prev) => updateDocs(prev));
        }
      })
      .catch((err) => console.log(err));
    return true;
  }

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const formatDate = (dateStr: string) => {
    if (!dateStr) return "-";
    const d = new Date(dateStr);
    return `${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`;
  };

  if (isMobile) {
    return (
      <Box sx={{ p: 2, backgroundColor: "#fff" }}>
        <Typography variant="h6">KYC related documents</Typography>
        <Grid container spacing={2}>
          {kycDocs.map((doc) => (
            <Grid item xs={12} key={doc.documentType}>
              <DocumentRow
                docItem={doc}
                isMobile={true}
                formatDate={formatDate}
                toggleEdit={() => {}}
                UploadDocument={(file, type) => UploadDocument(file, type, "user")}
              />
            </Grid>
          ))}
        </Grid>
        <Typography variant="h6" sx={{ mt: 4 }}>
          Orders related document
        </Typography>
        <Grid container spacing={2}>
          {orderDocs.map((doc) => (
            <Grid item xs={12} key={doc.documentType}>
              <DocumentRow
                docItem={doc}
                isMobile={true}
                formatDate={formatDate}
                toggleEdit={() => {}}
                UploadDocument={(file, type) => UploadDocument(file, type, "order")}
              />
            </Grid>
          ))}
        </Grid>
      </Box>
    );
  }

  return (
    <Box sx={{ p: 2, backgroundColor: "#fff" }}>
      <Typography variant="h6">KYC related documents</Typography>
      <Paper
        sx={{
          width: "100%",
          overflowX: "auto",
          borderRadius: 2,
          boxShadow: 3,
          backgroundColor: "#fff",
          mb: 4,
        }}
      >
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                {["Document Name", "Upload Date", "Last Updated", "Actions"].map((label, i) => (
                  <TableCell
                    key={i}
                    sx={{
                      minWidth: i === 0 ? "220px" : i === 1 ? "150px" : i === 2 ? "120px" : "auto",
                      fontWeight: "bold",
                      color: "#000",
                      backgroundColor: "#fff",
                      borderBottom: "2px solid #000",
                    }}
                  >
                    {label}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {kycDocs.map((doc) => (
                <DocumentRow
                  key={doc.documentType}
                  docItem={doc}
                  isMobile={false}
                  formatDate={formatDate}
                  toggleEdit={() => {}}
                  UploadDocument={(file, type) => UploadDocument(file, type, "user")}
                />
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
      <Typography variant="h6" sx={{ mb: 2 }}>
        Orders related document
      </Typography>
      <Paper sx={{ width: "100%", overflowX: "auto", borderRadius: 2, boxShadow: 3, backgroundColor: "#fff" }}>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                {["Document Name", "Upload Date", "Last Updated", "Actions"].map((label, i) => (
                  <TableCell
                    key={i}
                    sx={{
                      minWidth: i === 0 ? "220px" : i === 1 ? "150px" : i === 2 ? "120px" : "auto",
                      fontWeight: "bold",
                      color: "#000",
                      backgroundColor: "#fff",
                      borderBottom: "2px solid #000",
                    }}
                  >
                    {label}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {orderDocs.map((doc) => (
                <DocumentRow
                  key={doc.documentType}
                  docItem={doc}
                  isMobile={false}
                  formatDate={formatDate}
                  toggleEdit={() => {}}
                  UploadDocument={(file, type) => UploadDocument(file, type, "order")}
                />
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </Box>
  );
};

export default DocumentsTable;
