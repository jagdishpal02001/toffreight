"use client";
import React, { useContext, useState } from "react";
import ApiContext from "@/contexts/APIContext/ApiContext";
import { APIEndpoints } from "@/Helpers/Constants";
import { toast } from "react-toastify";
import { Send } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import FileUploader from "@/components/Document/FileUploader";
import AppContext from "@/contexts/AppContext/AppContext";

interface AdminDocumentManagerProps {
  userId: string;
  orderId: string;
}

const AdminDocumentManager: React.FC<AdminDocumentManagerProps> = ({ userId, orderId }) => {
  const { CallAPIEndpoint } = useContext(ApiContext);
  const { setIsLoadingRequired } = useContext(AppContext);
  const [requestDocType, setRequestDocType] = useState<string>("");
  const [uploadDocType, setUploadDocType] = useState<string>("");
  const [docOptions, setDocOptions] = useState<string[]>([
    "Adhaar Card",
    "PAN Card",
    "Voter ID Card",
    "DL",
    "KBC",
  ]);
  const [customOptionVisible, setCustomOptionVisible] = useState<boolean>(false);
  const [customUploadOption, setCustomUploadOption] = useState<string>("");

  const handleRequest = () => {
    CallAPIEndpoint({
      name: APIEndpoints.requestDocument,
      method: "POST",
      urlExt: `/${userId}/request`,
      data: { documentType: requestDocType, documentFor: "order", orderId },
      useAuth: true,
    })
      .then((resp: { message: string }) => {setIsLoadingRequired((prev)=>{return {...prev,requestedDocuments:true}}); toast.success(resp.message)

      })
      .catch((err) => toast.error(err.message));
  };

  const addCustomOption = () => {
    if (customUploadOption.trim() !== "") {
      if (!docOptions.includes(customUploadOption)) {
        setDocOptions([...docOptions, customUploadOption]);
      }
      setUploadDocType(customUploadOption);
      setCustomOptionVisible(false);
      setCustomUploadOption("");
    }
  };

   const handleUploadSuccess = (resp: { url: string; message: string }) => {
      toast.success(resp.message);
      setIsLoadingRequired((prev)=>{return {...prev,uploadedByAdmin:true}});
      // setRequestedOrders((prev) =>
      //   prev.map((doc) =>
      //     doc.id === documentId ? { ...doc, status: "uploaded", documentUrl: resp.url } : doc
      //   )
      // );
    };
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Card className="bg-white shadow-lg">
        <CardHeader>
          <CardTitle className="text-2xl font-bold">Request Document</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="requestDocType">Document Type</Label>
              <Select value={requestDocType} onValueChange={(value) => setRequestDocType(value)}>
                <SelectTrigger id="requestDocType">
                  <SelectValue placeholder="Select document type" />
                </SelectTrigger>
                <SelectContent className="z-50 bg-white">
                  {docOptions.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <Button
              variant="default"
              onClick={handleRequest}
              className="w-full bg-black text-white hover:bg-gray-800"
            >
              <Send className="mr-2 h-4 w-4" /> Request Document
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-white shadow-lg">
        <CardHeader>
          <CardTitle className="text-2xl font-bold">Upload Document</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="uploadDocType">Document Type</Label>
              <Select
                value={uploadDocType}
                onValueChange={(value) => {
                  if (value === "custom") {
                    setCustomOptionVisible(true);
                  } else {
                    setUploadDocType(value);
                  }
                }}
              >
                <SelectTrigger id="uploadDocType">
                  <SelectValue placeholder="Select document type" />
                </SelectTrigger>
                <SelectContent className="z-50 bg-white">
                  {docOptions.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type}
                    </SelectItem>
                  ))}
                  <SelectItem value="custom">Add custom document type</SelectItem>
                </SelectContent>
              </Select>
              {customOptionVisible && (
                <div className="flex space-x-2 mt-2">
                  <Input
                    value={customUploadOption}
                    onChange={(e) => setCustomUploadOption(e.target.value)}
                    placeholder="Enter custom document type"
                  />
                  <Button onClick={addCustomOption} className="bg-black text-white hover:bg-gray-800">
                    Add
                  </Button>
                </div>
              )}
            </div>
            <FileUploader
              userId={userId}
              docFor="order"
              documentType={uploadDocType}
              extraData={{ orderId }}
              onUploadSuccess={handleUploadSuccess}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminDocumentManager;
