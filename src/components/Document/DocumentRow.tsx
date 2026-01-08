// DocumentRow.tsx
import React from "react";
import {
  Box,
  Button,
  LinearProgress,
  Typography,
  Card,
  CardContent,
  CardActions,
  TableCell,
  TableRow,
} from "@mui/material";
import DocUploadAndDisplay from "../HelperComponents/DocUploadAndDisplay";
import { DocumentRowProps } from "@/interfaces/documents/Documents";


const DocumentRow: React.FC<DocumentRowProps> = ({
  docItem,
  isMobile,
  formatDate,
  toggleEdit,
  UploadDocument,
}) => {
  const progressBar = (
    <Box sx={{ mt: 1 }}>
      <LinearProgress
        variant="determinate"
        value={docItem.uploadProgress}
        sx={{
          backgroundColor: "#fff",
          "& .MuiLinearProgress-bar": { backgroundColor: "#000" },
        }}
      />
      <Typography variant="caption" sx={{ color: "#000" }}>
        {docItem.uploadProgress}%
      </Typography>
    </Box>
  );

  if (isMobile) {
    return (
      <Card variant="outlined" sx={{ borderRadius: 2, backgroundColor: "#fff" }}>
        <CardContent>
          <Typography variant="h6" sx={{ color: "#000" }}>
            {docItem.documentType}
          </Typography>
          <Typography variant="body2" sx={{ color: "#000", mt: 1 }}>
            Upload Date: {formatDate(docItem.createdAt)}
          </Typography>
          <Typography variant="body2" sx={{ color: "#000" }}>
            Last Updated: {formatDate(docItem.updatedAt)}
          </Typography>
          {docItem.uploadProgress > 0 && docItem.uploadProgress < 100 && progressBar}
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
                  sx={{ textTransform: "none", color: "#000" }}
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
                  sx={{
                    textTransform: "none",
                    color: "#000",
                    border: "1px solid #000",
                  }}
                >
                  View Document
                </Button>
                <Button
                  size="small"
                  onClick={() => toggleEdit(docItem.documentType, true)}
                  sx={{
                    textTransform: "none",
                    color: "#000",
                    border: "1px solid #000",
                  }}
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
    );
  } else {
    return (
      <TableRow hover>
        <TableCell>
          <Typography variant="subtitle1" sx={{ color: "#000" }}>
            {docItem.documentType}
          </Typography>
        </TableCell>
        <TableCell>
          <Typography variant="body2" sx={{ color: "#000" }}>
            {formatDate(docItem.createdAt)}
          </Typography>
        </TableCell>
        <TableCell>
          <Typography variant="body2" sx={{ color: "#000" }}>
            {formatDate(docItem.updatedAt)}
          </Typography>
        </TableCell>
        <TableCell>
          {docItem.uploadProgress > 0 && docItem.uploadProgress < 100 && progressBar}
          {docItem.documentUrl ? (
            docItem.isEditing ? (
              <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
                <DocUploadAndDisplay
                  isEditing={docItem.isEditing}
                  onCancel={() => toggleEdit(docItem.documentType, false)}
                  uploadStateFn={docItem.uploadFn}
                  docState={docItem.locDoc}
                  docName={docItem.documentType}
                  uploadDocToServer={UploadDocument}
                /></Box>
              
            ) : (
              <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
                <Button
                  size="small"
                  href={docItem.documentUrl}
                  target="_blank"
                  sx={{
                    textTransform: "none",
                    color: "#000",
                    border: "1px solid #000",
                  }}
                >
                  View Document
                </Button>
                <Button
                  size="small"
                  onClick={() => toggleEdit(docItem.documentType, true)}
                  sx={{
                    textTransform: "none",
                    color: "#000",
                    border: "1px solid #000",
                  }}
                >
                  Edit Document
                </Button>
              </Box>
            )
          ) : (
            <DocUploadAndDisplay
            isEditing={docItem.isEditing}
            onCancel={() => toggleEdit(docItem.documentType, false)}
              uploadStateFn={docItem.uploadFn}
              docState={docItem.locDoc}
              docName={docItem.documentType}
              uploadDocToServer={UploadDocument}
            />
          )}
        </TableCell>
      </TableRow>
    );
  }
};

export default DocumentRow;
