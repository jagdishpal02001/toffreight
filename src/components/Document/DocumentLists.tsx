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
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { X } from "lucide-react";
import { APIEndpoints } from "@/Helpers/Constants";
import ApiContext from "@/contexts/APIContext/ApiContext";
import FileUploader from "@/components/Document/FileUploader";
import { toast } from "react-toastify";
import moment from "moment";
import AppContext from "@/contexts/AppContext/AppContext";
interface Document {
  id: string;
  userId: string;
  documentType: string;
  createdAt: string;
  documentUrl?: string;
  isRequested: boolean;
}

interface DocumentListsProps {
  userId: string;
  showIsRequested: boolean;
  orderId: string;
}

export default function DocumentLists({ userId, showIsRequested, orderId }: DocumentListsProps) {
  const { CallAPIEndpoint } = useContext(ApiContext);
  const { isLoadingRequired,setIsLoadingRequired } = useContext(AppContext);
  const [requestedOrders, setRequestedOrders] = useState<Document[]>([]);
  const [viewDocument, setViewDocument] = useState<string | null>(null);

  const handleGettingRequestedDocuments = async () =>{
    CallAPIEndpoint({
      name: APIEndpoints.getDocuments,
      method: "GET",
      urlExt: `/${userId}`,
      useAuth: true,
    })
      .then((resp) => {
        const orders = resp.order.filter((order: Document) => order.isRequested === showIsRequested);
        setRequestedOrders(orders);
      })
      .catch((err) => console.log(err));
  }
  useEffect(() => {
    handleGettingRequestedDocuments();
  }, [CallAPIEndpoint, userId, showIsRequested]);

  useEffect(()=>{
    if(isLoadingRequired.requestedDocuments){
      handleGettingRequestedDocuments();
      setIsLoadingRequired((prev)=>{return {...prev, requestedDocuments: false }});
    }
  },[isLoadingRequired.requestedDocuments]);

  const handleView = (documentUrl: string) => {
    window.open(documentUrl, "_blank");
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">
        {showIsRequested ? "Requested Documents" : "Uploaded By Users"}
      </h1>

      {/* Desktop view */}
      <div className="hidden md:block">
        <Table>
          <Dialog>
            <TableHeader>
              <TableRow>
                <TableCell>SN</TableCell>
                <TableCell>Document Name</TableCell>
                <TableCell>Requested On</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Action</TableCell>
              </TableRow>
            </TableHeader>
            <TableBody>
              {requestedOrders.map((doc, index) => (
                <TableRow key={doc.id}>
                  <TableCell>{index + 1}</TableCell>
                  <TableCell>{doc.documentType}</TableCell>
                  <TableCell>{moment(doc.createdAt).format('DD/MM/YYYY')}</TableCell>
                  <TableCell>{doc.documentUrl ? "Uploaded" : "Pending"}</TableCell>
                  <TableCell>
                    {doc.documentUrl ? (
                      <>
                        <Button variant="outline" className="mr-2" onClick={() => handleView(doc.documentUrl!)}>
                          View
                        </Button>
                        <FileUploader
                          documentId={doc.id}
                          userId={doc.userId}
                          documentType={doc.documentType}
                          docFor="order"
                          extraData={{ orderId }}
                          triggerText="Edit"
                          onUploadSuccess={(resp) => {
                            setRequestedOrders((prev) =>
                              prev.map((d) => (d.id === doc.id ? { ...d, documentUrl: resp.url } : d))
                            );
                            toast.success(resp.message);
                          }
                          }
                        />
                      </>
                    ) : (
                      <FileUploader
                        documentId={doc.id}
                        userId={doc.userId}
                        documentType={doc.documentType}
                        docFor="order"
                        extraData={{ orderId }}
                        triggerText="Upload"
                        onUploadSuccess={(resp) =>
                          setRequestedOrders((prev) =>
                            prev.map((d) => (d.id === doc.id ? { ...d, documentUrl: resp.url } : d))
                          )
                        }
                      />
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Dialog>
        </Table>
      </div>

      {/* Mobile view */}
      <div className="md:hidden space-y-4">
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
                  <Button variant="outline" className="mr-2" onClick={() => handleView(doc.documentUrl!)}>
                    View
                  </Button>
                  <FileUploader
                    documentId={doc.id}
                    userId={doc.userId}
                    documentType={doc.documentType}
                    docFor="order"
                    extraData={{ orderId }}
                    triggerText="Edit"
                    onUploadSuccess={(resp) =>
                      setRequestedOrders((prev) =>
                        prev.map((d) => (d.id === doc.id ? { ...d, documentUrl: resp.url } : d))
                      )
                    }
                  />
                </>
              ) : (
                <FileUploader
                  documentId={doc.id}
                  userId={doc.userId}
                  documentType={doc.documentType}
                  docFor="order"
                  extraData={{ orderId }}
                  triggerText="Upload"
                  onUploadSuccess={(resp) =>
                    setRequestedOrders((prev) =>
                      prev.map((d) => (d.id === doc.id ? { ...d, documentUrl: resp.url } : d))
                    )
                  }
                />
              )}
            </CardFooter>
          </Card>
        ))}
      </div>

      {viewDocument && (
        <Dialog open={!!viewDocument} onOpenChange={() => setViewDocument(null)}>
          <DialogContent className="max-w-4xl w-full h-[80vh]">
            <DialogHeader>
              <DialogTitle className="flex justify-between items-center">
                View Document
                <Button variant="ghost" onClick={() => setViewDocument(null)}>
                  <X className="h-4 w-4" />
                </Button>
              </DialogTitle>
            </DialogHeader>
            <iframe src={viewDocument} className="w-full h-full" />
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
