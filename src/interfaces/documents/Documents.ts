import { DocumentType } from "@/interfaces/components/DocumentsTable";
export interface DocumentItemInterface {
    docName: string;
    documentType: DocumentType;
    createdAt: string | "";
    updatedAt: string | "";
    documentUrl: string | "";
    uploadFn: (docId: string, doc: File | null) => void;
    locDoc: File | null;
    uploadProgress: number | 0;
    isEditing?: boolean | false;
    uploadedBy : string;
  }
  
  
  export interface DocumentRowProps {
    docItem: DocumentItemInterface; // Replace with your proper type
    isMobile: boolean;
    formatDate: (dateStr: string) => string;
    toggleEdit: (documentType: string, newVal: boolean) => void;
    UploadDocument: (doc: File, documentType: string) => boolean;
  }