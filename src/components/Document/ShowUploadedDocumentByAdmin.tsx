"use client"

import React, { useContext, useState, useEffect } from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { APIEndpoints } from "@/Helpers/Constants"
import ApiContext from "@/contexts/APIContext/ApiContext"
import { DocumentItemInterface } from "@/interfaces/documents/Documents"
import AppContext from "@/contexts/AppContext/AppContext"
import { toast } from "react-toastify"

interface DocumentListsProps {
  userId: string
  showIsRequested: boolean
}

export default function DocumentLists({ userId, showIsRequested }: DocumentListsProps) {
  const [requestedOrders, setRequestedOrders] = useState<DocumentItemInterface[]>([])
  const { CallAPIEndpoint } = useContext(ApiContext)
  const { isLoadingRequired,setIsLoadingRequired } = useContext(AppContext)

  const fetChAdminUploadedDocuments = async () =>{
    CallAPIEndpoint({
      name: APIEndpoints.getDocuments,
      method: "GET",
      urlExt: `/${userId}`,
      useAuth: true,
    })
      .then((resp: { order: DocumentItemInterface[] }) => {
        const requestedOrders = resp.order.filter(
          (order: DocumentItemInterface) =>
            order.uploadedBy === "admin" || order.uploadedBy === "super_admin"
        )
        setRequestedOrders(requestedOrders)
        console.log({ requestedOrders })
      })
      .catch((err) => toast.error(err.message|| "something went wrong"))
  }
  useEffect(() => {
    fetChAdminUploadedDocuments();
  }, [CallAPIEndpoint, userId, showIsRequested])
  
  useEffect(() => {
    if(isLoadingRequired.uploadedByAdmin){
      fetChAdminUploadedDocuments();
      setIsLoadingRequired((prev)=>{return {...prev,uploadedByAdmin:true}});
    }
  }, [isLoadingRequired.uploadedByAdmin])

  const handleView = (documentUrl: string) => {
    window.open(documentUrl, "_blank")
  }

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Uploaded By Admin</h1>

      {/* Desktop view */}
      <div className="hidden md:block">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>SN</TableHead>
              <TableHead>Document Name</TableHead>
              <TableHead>Requested On</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {requestedOrders.map((doc, index) => (
              <TableRow key={index}>
                <TableCell>{index + 1}</TableCell>
                <TableCell>{doc.documentType}</TableCell>
                <TableCell>{doc.createdAt}</TableCell>
                <TableCell>{!doc.documentUrl ? "Pending" : "Uploaded"}</TableCell>
                <TableCell>
                  {doc.documentUrl && (
                    <Button variant="outline" className="mr-2" onClick={() => handleView(doc.documentUrl)}>
                      View
                    </Button>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Mobile view */}
      <div className="md:hidden space-y-4">
        {requestedOrders.map((doc, index) => (
          <Card key={index}>
            <CardHeader>
              <CardTitle>{doc.documentType}</CardTitle>
            </CardHeader>
            <CardContent>
              <p>SN: {index + 1}</p>
              <p>Requested On: {doc.createdAt}</p>
              <p>Status: {!doc.documentUrl ? "pending" : "uploaded"}</p>
            </CardContent>
            <CardFooter>
              {doc.documentUrl && (
                <Button variant="outline" className="mr-2" onClick={() => handleView(doc.documentUrl)}>
                  View
                </Button>
              )}
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  )
}
