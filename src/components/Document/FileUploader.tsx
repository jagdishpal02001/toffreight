// FileUploader.tsx
import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import ProgressBar from "@/components/ui/progress";
import { useFileUpload } from "@/hooks/useFileUpload";

interface FileUploaderProps {
  documentId?: string;
  userId: string;
  documentType: string;
  docFor: "user" | "order";
  triggerText?: string;
  extraData?: { orderId: string };
  onUploadSuccess?: (resp: { url: string; message: string }) => void;
}

const FileUploader: React.FC<FileUploaderProps> = ({
  documentId,
  userId,
  documentType,
  docFor,
  triggerText = "Upload",
  onUploadSuccess,
  extraData = {},
}) => {
  const [open, setOpen] = useState(false);
  const { uploadProgress, handleFileChange, uploadFile } = useFileUpload();

  const handleUploadClick = async () => {
    const resp = await uploadFile(
      documentId,
      userId,
      documentType,
      docFor,
      extraData,
    );
    if (resp) {
      setOpen(false);
      if (onUploadSuccess) {
        onUploadSuccess(resp);
      }
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline">{triggerText}</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Upload Document</DialogTitle>
        </DialogHeader>
        <Input
          className={"cursor-pointer"}
          type="file"
          onChange={handleFileChange}
        />
        {uploadProgress > 0 && uploadProgress < 100 && (
          <ProgressBar progress={uploadProgress} />
        )}
        <Button className="bg-black text-white" onClick={handleUploadClick}>
          Upload
        </Button>
      </DialogContent>
    </Dialog>
  );
};

export default FileUploader;
