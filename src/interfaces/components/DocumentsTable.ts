export enum DocumentType {
  VoterID = "VOTERID_CARD",
  AdhaarCard = "AADHAR_CARD",
  PanCard = "PAN_CARD",
}

export interface DocApiResType {
  documentType: DocumentType;
  documentUrl: string;
  createdAt: string;
  updatedAt: string;
  isEditing?: boolean;
}

// export interface DocumentTableRow extends DocApiResType {
//   docName: string;
//   uploadFn: (docId: string, doc: File | null) => void;
//   locDoc: File | null;
// }
export interface DocumentTableRow extends DocApiResType {
  docName: string;
  documentType: DocumentType;
  createdAt: string;
  updatedAt: string;
  documentUrl: string;
  uploadFn: (docId: string, doc: File | null) => void;
  locDoc: File | null;
  uploadProgress?: number; // Add this line (optional property)
}

export interface DocumentsTableInterface {
  tableHeader: {
    label: string;
    minWid?: string;
  }[];
  tableRows: DocumentTableRow[];
}
