export interface User {
  name: string;
  email: string;
  mobileNumber: string;
  profilePicture: string;
}

export interface OrderData {
  id: string;
  userId: string;
  updatedBy: string | null;
  containerType: string;
  from: string;
  to: string;
  scheduledDate: string;
  provider: string;
  estPrice: number;
  actualPrice: number | null;
  status: string;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
  user: User;
  documentType: string;
  documentUrl: string;
  orderUid: string;
}
