"use client";

import React, { useContext, useState, useEffect } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { APIEndpoints } from "@/Helpers/Constants";
import ApiContext from "@/contexts/APIContext/ApiContext";
import { toast } from "react-toastify";
import FileUploader from "@/components/Document/FileUploader";
import { OrderData } from "@/interfaces/orders/Order";

interface DocumentListsProps {
  userId: string;
}

export default function DocumentLists({ userId }: DocumentListsProps) {
  const { CallAPIEndpoint } = useContext(ApiContext);
  const [requestedOrders, setRequestedOrders] = useState<OrderData[]>([]);

  useEffect(() => {
    CallAPIEndpoint({
      name: APIEndpoints.getDocuments,
      method: "GET",
      urlExt: `/${userId}`,
      useAuth: true,
    })
      .then((resp) => {
        const orders = resp.user.filter((order) => order.isRequested === false);
        setRequestedOrders(orders);
      })
      .catch((err) => console.log(err));
  }, [CallAPIEndpoint, userId]);

  const handleUploadSuccess = (
    documentId: string,
    resp: { url: string; message: string },
  ) => {
    toast.success(resp.message);
    setRequestedOrders((prev) =>
      prev.map((doc) =>
        doc.id === documentId
          ? { ...doc, status: "uploaded", documentUrl: resp.url }
          : doc,
      ),
    );
  };

  const handleView = (documentUrl: string) => {
    window.open(documentUrl, "_blank");
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="mb-4 text-2xl font-bold">Documents for KYC</h1>

      <div className="hidden md:block">
        <Table>
          <TableHeader>
            <TableRow>
              <TableCell style={{ fontWeight: "bold" }}>SN</TableCell>
              <TableCell style={{ fontWeight: "bold" }}>
                Document Name
              </TableCell>
              <TableCell style={{ fontWeight: "bold" }}>Requested On</TableCell>
              <TableCell style={{ fontWeight: "bold" }}>Status</TableCell>
              <TableCell style={{ fontWeight: "bold" }}>Action</TableCell>
            </TableRow>
          </TableHeader>
          <TableBody>
            {requestedOrders.map((doc, index) => (
              <TableRow key={doc.id}>
                <TableCell>{index + 1}</TableCell>
                <TableCell>{doc.documentType}</TableCell>
                <TableCell>{doc.createdAt}</TableCell>
                <TableCell>
                  {doc.documentUrl ? "Uploaded" : "Pending"}
                </TableCell>
                <TableCell>
                  {doc.documentUrl ? (
                    <>
                      <Button
                        variant="outline"
                        className="mr-2"
                        onClick={() => handleView(doc.documentUrl)}
                      >
                        View
                      </Button>
                      <FileUploader
                        documentId={doc.id}
                        userId={doc.userId}
                        documentType={doc.documentType}
                        docFor="user"
                        triggerText="Edit"
                        onUploadSuccess={(resp) =>
                          handleUploadSuccess(doc.id, resp)
                        }
                      />
                    </>
                  ) : (
                    <FileUploader
                      documentId={doc.id}
                      userId={doc.userId}
                      documentType={doc.documentType}
                      docFor="user"
                      triggerText="Upload"
                      onUploadSuccess={(resp) =>
                        handleUploadSuccess(doc.id, resp)
                      }
                    />
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <div className="space-y-4 md:hidden">
        {requestedOrders.map((doc, index) => (
          <Card key={doc.id}>
            <CardHeader>
              <CardTitle>{doc.documentType}</CardTitle>
            </CardHeader>
            <CardContent>
              <p>SN: {index + 1}</p>
              <p>Requested On: {doc.createdAt}</p>
              <p>Status: {doc.documentUrl ? "Uploaded" : "Pending"}</p>
            </CardContent>
            <CardFooter>
              {doc.documentUrl ? (
                <>
                  <Button
                    variant="outline"
                    className="mr-2"
                    onClick={() => handleView(doc.documentUrl)}
                  >
                    View
                  </Button>
                  <FileUploader
                    documentId={doc.id}
                    userId={doc.userId}
                    documentType={doc.documentType}
                    docFor="user"
                    triggerText="Edit"
                    onUploadSuccess={(resp) =>
                      handleUploadSuccess(doc.id, resp)
                    }
                  />
                </>
              ) : (
                <FileUploader
                  documentId={doc.id}
                  userId={doc.userId}
                  documentType={doc.documentType}
                  docFor="user"
                  triggerText="Upload"
                  onUploadSuccess={(resp) => handleUploadSuccess(doc.id, resp)}
                />
              )}
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
