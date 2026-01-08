// useFileUpload.ts
import { useState, useContext } from "react";
import { AxiosProgressEvent } from "axios";
import ApiContext from "@/contexts/APIContext/ApiContext";
import { toast } from "react-toastify";

export const useFileUpload = () => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const { CallAPIEndpoint } = useContext(ApiContext);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const uploadFile = (
    documentId: string,
    userId: string,
    documentType: string,
    docFor: "user" | "order",
    extraData?: { orderId?: string }
  ): Promise<{ url: string; message: string }> => {
    return new Promise((resolve, reject) => {
      if (!selectedFile) {
        alert("Please select a file to upload");
        return reject("No file selected");
      }

      const formData = new FormData();
      formData.append("file", selectedFile);
      formData.append("documentType", documentType);
      formData.append("documentFor", docFor);
      if(extraData?.orderId){
          formData.append("orderId", extraData.orderId);
      }

      CallAPIEndpoint({
        name: "postDocuments",
        data: formData,
        method: "POST",
        urlExt: `/${userId}`,
        useAuth: true,
        onUploadProgress: (progressEvent: AxiosProgressEvent) => {
          if (progressEvent.total) {
            const progress = Math.round((progressEvent.loaded * 100) / progressEvent.total);
            setUploadProgress(progress);
          }
        },
      })
        .then((resp: { url: string; message: string }) => {
          setSelectedFile(null);
          setUploadProgress(0);
          resolve(resp);
        })
        .catch((err) => {
          toast.error(err.message || "File size is too large.");
          reject(err);
        });
    });
  };

  return { selectedFile, uploadProgress, handleFileChange, uploadFile };
};
