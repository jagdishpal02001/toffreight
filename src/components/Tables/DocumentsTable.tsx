"use client";
import { useContext, useEffect, useState } from "react";
import ApiContext from "@/contexts/APIContext/ApiContext";
import { APIEndpoints } from "@/Helpers/Constants";
import DocUploadAndDisplay from "../HelperComponents/DocUploadAndDisplay";
import {
  DocApiResType,
  DocumentsTableInterface,
  DocumentType,
} from "@/interfaces/components/DocumentsTable";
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
  Button,
  useMediaQuery,
  useTheme,
  Card,
  CardContent,
  CardActions,
  Grid,
  LinearProgress,
} from "@mui/material";
import {AxiosProgressEvent} from 'axios';

const DocumentsTable = ({ userId }) => {
  const { CallAPIEndpoint } = useContext(ApiContext);

  // Update a specific document row when a new file is chosen.
  function updateDoc(docId: string, doc: File | null) {
    setUserDocuments((prev) => {
      const updatedTableRows = prev.tableRows?.map((item) => {
        if (item?.documentType === docId) {
          return { ...item, locDoc: doc };
        }
        return item;
      });
      return { ...prev, tableRows: updatedTableRows };
    });
  }

  // Toggle editing mode for a specific document row.
  function toggleEdit(documentType: string, newVal: boolean) {
    setUserDocuments((prev) => {
      const updatedTableRows = prev.tableRows?.map((item) => {
        if (item.documentType === documentType) {
          return { ...item, isEditing: newVal };
        }
        return item;
      });
      return { ...prev, tableRows: updatedTableRows };
    });
  }

  // Initialize documents state with an added uploadProgress and isEditing property.
  const [userDocuments, setUserDocuments] = useState<DocumentsTableInterface>({
    tableHeader: [
      { label: "Document Name", minWid: "220px" },
      { label: "Upload Date", minWid: "150px" },
      { label: "Last Updated", minWid: "120px" },
      { label: "Actions" },
    ],
    tableRows: [
      {
        docName: "Adhaar Card",
        documentType: DocumentType.AdhaarCard,
        createdAt: "",
        updatedAt: "",
        documentUrl: "",
        uploadFn: updateDoc,
        locDoc: null,
        uploadProgress: 0,
        isEditing: false,
      },
      {
        docName: "PAN Card",
        documentType: DocumentType.PanCard,
        createdAt: "",
        updatedAt: "",
        documentUrl: "",
        uploadFn: updateDoc,
        locDoc: null,
        uploadProgress: 0,
        isEditing: false,
      },
      {
        docName: "Voter ID Card",
        documentType: DocumentType.VoterID,
        createdAt: "",
        updatedAt: "",
        documentUrl: "",
        uploadFn: updateDoc,
        locDoc: null,
        uploadProgress: 0,
        isEditing: false,
      },
    ],
  });

  // On component mount, fetch the current document data.
  useEffect(() => {
    CallAPIEndpoint({
      name: APIEndpoints.getDocuments,
      method: "GET",
      urlExt: `/${userId}`,
      useAuth: true,
    })
      .then((resp: DocApiResType[]) => {
        setUserDocuments((prev) => {
          const updatedTableRows = prev.tableRows?.map((item) => {
            const cloudDoc = resp?.find(
              (x) => x.documentType === item?.documentType
            );
            return cloudDoc ? { ...item, ...cloudDoc } : item;
          });
          return { ...prev, tableRows: updatedTableRows };
        });
      })
      .catch((err) => {
        console.log(err);
      });
  }, [CallAPIEndpoint, userId]);

  // UploadDocument: Uploads file to the server and updates the progress.
  function UploadDocument(doc: File, documentType: string) {
    const fileTobeUploaded = new FormData();
    fileTobeUploaded.append("file", doc);
    fileTobeUploaded.append("documentType", documentType);
    CallAPIEndpoint({
      name: APIEndpoints.postDocuments,
      data: fileTobeUploaded,
      method: "POST",
      urlExt: `/${userId}`,
      useAuth: true,
      onUploadProgress: (progressEvent: AxiosProgressEvent) => {
        const progress = Math.round(
          (progressEvent.loaded * 100) / progressEvent.total
        );
        setUserDocuments((prev) => {
          const updatedTableRows = prev.tableRows?.map((item) => {
            if (item?.documentType === documentType) {
              return { ...item, uploadProgress: progress };
            }
            return item;
          });
          return { ...prev, tableRows: updatedTableRows };
        });
      },
    })
      .then((uploadResp: { url: string }) => {
        setUserDocuments((prev) => {
          const dateString = new Date().toISOString();
          const updatedTableRows = prev.tableRows?.map((item) => {
            if (item?.documentType === documentType) {
              return {
                ...item,
                createdAt: dateString,
                updatedAt: dateString,
                documentUrl: uploadResp?.url,
                uploadProgress: 0, // Reset progress after successful upload.
                isEditing: false, // Turn off editing mode after upload.
              };
            }
            return item;
          });
          return { ...prev, tableRows: updatedTableRows };
        });
      })
      .catch((err) => {
        console.log(err);
      });
    return true;
  }

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  // Helper function to format dates.
  const formatDate = (dateStr: string) => {
    if (!dateStr) return "-";
    const d = new Date(dateStr);
    return `${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`;
  };

  // --- MOBILE VIEW ---
  if (isMobile) {
    return (
      <Box sx={{ p: 2 }}>
        <Grid container spacing={2}>
          {userDocuments?.tableRows?.map((docItem) => (
            <Grid item xs={12} key={docItem.documentType}>
              <Card variant="outlined" sx={{ borderRadius: 2 }}>
                <CardContent>
                  <Typography variant="h6" color="text.primary">
                    {docItem.docName}
                  </Typography>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mt: 1 }}
                  >
                    Upload Date: {formatDate(docItem.createdAt)}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Last Updated: {formatDate(docItem.updatedAt)}
                  </Typography>
                  {docItem.uploadProgress > 0 &&
                    docItem.uploadProgress < 100 && (
                      <Box sx={{ mt: 1 }}>
                        <LinearProgress
                          variant="determinate"
                          value={docItem.uploadProgress}
                        />
                        <Typography variant="caption" color="text.secondary">
                          {docItem.uploadProgress}%
                        </Typography>
                      </Box>
                    )}
                </CardContent>
                <CardActions>
                  {docItem.documentUrl ? (
                    docItem.isEditing ? (
                      <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                        <DocUploadAndDisplay
                          uploadStateFn={docItem.uploadFn}
                          docState={docItem.locDoc}
                          docName={docItem.documentType}
                          uploadDocToServer={UploadDocument}
                        />
                        <Button
                          size="small"
                          onClick={() => toggleEdit(docItem.documentType, false)}
                          sx={{ textTransform: "none" }}
                        >
                          Cancel
                        </Button>
                      </Box>
                    ) : (
                      <Box sx={{ display: "flex", gap: 1 }}>
                        <Button
                          size="small"
                          href={docItem.documentUrl}
                          target="_blank"
                          sx={{ textTransform: "none" }}
                        >
                          View Document
                        </Button>
                        <Button
                          size="small"
                          onClick={() => toggleEdit(docItem.documentType, true)}
                          sx={{ textTransform: "none" }}
                        >
                          Edit Document
                        </Button>
                      </Box>
                    )
                  ) : (
                    <DocUploadAndDisplay
                      uploadStateFn={docItem.uploadFn}
                      docState={docItem.locDoc}
                      docName={docItem.documentType}
                      uploadDocToServer={UploadDocument}
                    />
                  )}
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>
    );
  }

  // --- DESKTOP VIEW ---
  return (
    <Box sx={{ p: 2 }}>
      <Paper
        sx={{
          width: "100%",
          overflowX: "auto",
          borderRadius: 2,
          boxShadow: 3,
        }}
      >
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                {userDocuments?.tableHeader?.map((item, key) => (
                  <TableCell
                    key={key}
                    sx={{
                      minWidth: item.minWid,
                      fontWeight: "bold",
                      color: theme.palette.text.primary,
                      backgroundColor: theme.palette.background.paper,
                      borderBottom: `2px solid ${theme.palette.divider}`,
                    }}
                  >
                    {item.label}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {userDocuments?.tableRows?.map((docItem) => (
                <TableRow key={docItem.documentType} hover>
                  <TableCell>
                    <Typography variant="subtitle1" color="text.primary">
                      {docItem.docName}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" color="text.secondary">
                      {formatDate(docItem.createdAt)}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" color="text.secondary">
                      {formatDate(docItem.updatedAt)}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    {docItem.uploadProgress > 0 &&
                      docItem.uploadProgress < 100 && (
                        <Box sx={{ mb: 1 }}>
                          <LinearProgress
                            variant="determinate"
                            value={docItem.uploadProgress}
                          />
                          <Typography variant="caption" color="text.secondary">
                            {docItem.uploadProgress}%
                          </Typography>
                        </Box>
                      )}
                    {docItem.documentUrl ? (
                      docItem.isEditing ? (
                        <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                          <DocUploadAndDisplay
                            uploadStateFn={docItem.uploadFn}
                            docState={docItem.locDoc}
                            docName={docItem.documentType}
                            uploadDocToServer={UploadDocument}
                          />
                          <Button
                            size="small"
                            onClick={() => toggleEdit(docItem.documentType, false)}
                            sx={{ textTransform: "none" }}
                          >
                            Cancel
                          </Button>
                        </Box>
                      ) : (
                        <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
                          <Button
                            size="small"
                            href={docItem.documentUrl}
                            target="_blank"
                            sx={{ textTransform: "none" }}
                          >
                            View Document
                          </Button>
                          <Button
                            size="small"
                            onClick={() => toggleEdit(docItem.documentType, true)}
                            sx={{ textTransform: "none" }}
                          >
                            Edit Document
                          </Button>
                        </Box>
                      )
                    ) : (
                      <DocUploadAndDisplay
                        uploadStateFn={docItem.uploadFn}
                        docState={docItem.locDoc}
                        docName={docItem.documentType}
                        uploadDocToServer={UploadDocument}
                      />
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </Box>
  );
};

export default DocumentsTable;
