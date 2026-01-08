"use client";

import React, { useState, useContext } from "react";
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Package,
  Tag,
  DollarSign,
  Calendar,
  Mail,
  MapPin,
  Send,
  User,
} from "lucide-react";
import BackButton from "@/components/HelperComponents/BackButton";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { toast } from "react-toastify";
import ApiContext from "@/contexts/APIContext/ApiContext";
import { APIEndpoints } from "@/Helpers/Constants";
import { OrderData } from "@/interfaces/orders/Order";

type UpdatableField = "actualPrice" | "status" | "scheduledDate";

type OrderUpdate = Partial<{
  [K in UpdatableField]: OrderData[K];
}>;

const OrderInfoCardFinal: React.FC<{
  orderData: OrderData;
  isAdminPage: boolean;
  setMainOrderData: React.Dispatch<React.SetStateAction<OrderData>>;
}> = ({ orderData: initialOrderData, isAdminPage, setMainOrderData }) => {
  const [orderData, setOrderData] = useState<OrderData>(initialOrderData);
  const [newActualPrice, setNewActualPrice] = useState<number | null>(
    orderData.actualPrice,
  );
  const [newStatus, setNewStatus] = useState<string>(orderData.status);
  const [newScheduledFor, setNewScheduledFor] = useState<string>(
    orderData.scheduledDate.split("T")[0],
  );
  const [openConfirmDialog, setOpenConfirmDialog] = useState(false);
  const [updatedFields, setUpdatedFields] = useState<
    Partial<
      Record<
        UpdatableField,
        { old: OrderData[UpdatableField]; new: OrderData[UpdatableField] }
      >
    >
  >({});

  const { CallAPIEndpoint } = useContext(ApiContext);

  const statusOptions = [
    { key: "pending", value: "Pending" },
    { key: "approve", value: "Approve" },
    { key: "document_pending", value: "Document Pending" },
    { key: "ready", value: "Ready" },
    { key: "completed", value: "Completed" },
    { key: "cancel", value: "Cancel" },
  ];

  const handleInputChange = (field: UpdatableField, value: string | number) => {
    let updatedValue: OrderData[UpdatableField];
    if (field === "actualPrice") {
      updatedValue = Number.parseFloat(
        value as string,
      ) as OrderData[UpdatableField];
      setNewActualPrice(updatedValue as number);
    } else if (field === "status") {
      updatedValue = value as OrderData[UpdatableField];
      setNewStatus(updatedValue as string);
    } else if (field === "scheduledDate") {
      updatedValue = value as OrderData[UpdatableField];
      setNewScheduledFor(updatedValue as string);
    } else {
      updatedValue = value as OrderData[UpdatableField];
    }
    setUpdatedFields((prev) => ({
      ...prev,
      [field]: { old: orderData[field], new: updatedValue },
    }));
  };

  const handleUpdateOrder = () => {
    if (Object.keys(updatedFields).length === 0) {
      toast.info("No changes to update");
      return;
    }
    setOpenConfirmDialog(true);
  };

  const confirmUpdate = () => {
    const dataToUpdate: OrderUpdate = {};
    for (const key in updatedFields) {
      if (Object.prototype.hasOwnProperty.call(updatedFields, key)) {
        const k = key as UpdatableField;
        const newValue = updatedFields[k]!.new;
        switch (k) {
          case "actualPrice":
            dataToUpdate.actualPrice = newValue as number;
            break;
          case "status":
            dataToUpdate.status = newValue as string;
            break;
          case "scheduledDate":
            dataToUpdate.scheduledDate = newValue as string;
            break;
        }
      }
    }

    CallAPIEndpoint({
      method: "PATCH",
      name: APIEndpoints.updateOrder,
      urlExt: `/${orderData.id}`,
      useAuth: true,
      data: dataToUpdate,
    })
      .then(() => {
        setMainOrderData((prev: OrderData) => ({ ...prev, ...dataToUpdate }));
        setOrderData((prev: OrderData) => ({ ...prev, ...dataToUpdate }));
        setOpenConfirmDialog(false);
        setUpdatedFields({});
        toast.success("Order updated successfully!");
      })
      .catch((err: Error) => {
        setOpenConfirmDialog(false);
        toast.error(err?.message || "Failed to update order!");
      });
  };

  return (
    <>
      <Card className="my-4 overflow-hidden">
        <CardHeader className="bg-gray-100">
          <CardTitle className="flex items-center text-xl font-bold md:text-2xl">
            <BackButton /> Order Details
            <Badge variant="secondary" className="ml-2">
              {orderData.status.toUpperCase()}
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-4 md:p-6">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <OrderInfoItem
              icon={<Package className="h-4 w-4" />}
              label="Order ID"
              value={orderData?.orderUid}
            />
            <OrderInfoItem
              icon={<Tag className="h-4 w-4" />}
              label="Status"
              value={
                <Select
                  disabled={!isAdminPage}
                  value={newStatus}
                  onValueChange={(value) => handleInputChange("status", value)}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    {statusOptions.map((status) => (
                      <SelectItem
                        className="bg-white"
                        key={status.key}
                        value={status.key}
                      >
                        {status.value}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              }
            />
            {isAdminPage && (
              <OrderInfoItem
                icon={<DollarSign className="h-4 w-4" />}
                label="Estimated Price"
                value={`$${orderData.estPrice.toFixed(2)}`}
              />
            )}
            {/* <OrderInfoItem
              icon={<DollarSign className="h-4 w-4" />}
              label="Estimated Price"
              value={`$${orderData.estPrice.toFixed(2)}`}
            /> */}
            <OrderInfoItem
              icon={<DollarSign className="h-4 w-4" />}
              label="Actual Price"
              value={
                <Input
                  type="number"
                  value={newActualPrice ?? ""}
                  onChange={(e) =>
                    handleInputChange("actualPrice", e.target.value)
                  }
                  className="w-full"
                  disabled={!isAdminPage}
                />
              }
            />
            <OrderInfoItem
              icon={<Calendar className="h-4 w-4" />}
              label="Ordered On"
              value={new Date(orderData.createdAt).toLocaleDateString()}
            />
            <OrderInfoItem
              icon={<Calendar className="h-4 w-4" />}
              label="Scheduled For"
              value={
                <Input
                  type="date"
                  value={newScheduledFor}
                  onChange={(e) =>
                    handleInputChange("scheduledDate", e.target.value)
                  }
                  className="w-full"
                  disabled={!isAdminPage}
                />
              }
            />
            <OrderInfoItem
              icon={<MapPin className="h-4 w-4" />}
              label="From"
              value={orderData.from}
            />
            <OrderInfoItem
              icon={<MapPin className="h-4 w-4" />}
              label="To"
              value={orderData.to}
            />
            <OrderInfoItem
              icon={<Package className="h-4 w-4" />}
              label="Container Type"
              value={orderData.containerType}
            />
            <OrderInfoItem
              icon={<User className="h-4 w-4" />}
              label="Container Provider"
              value={orderData.provider}
            />
            <OrderInfoItem
              icon={
                <Image
                  src={orderData.user.profilePicture || "/images/user/user.png"}
                  alt={orderData.user.name}
                  width={24}
                  height={24}
                  className="rounded-full"
                />
              }
              label="User Name"
              value={orderData.user.name}
            />
            <OrderInfoItem
              icon={<Mail className="h-4 w-4" />}
              label="Email"
              value={orderData.user.email}
            />
          </div>
          {isAdminPage && (
            <div className="mt-6">
              <Button
                variant="default"
                onClick={handleUpdateOrder}
                className="w-full bg-black text-white hover:bg-gray-800"
              >
                <Send className="mr-2 h-4 w-4" /> Update Order
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      <Dialog open={openConfirmDialog} onOpenChange={setOpenConfirmDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirm Order Update</DialogTitle>
            <DialogDescription>
              Are you sure you want to update the following fields?
            </DialogDescription>
          </DialogHeader>
          {Object.entries(updatedFields).map(([field, values]) => (
            <div key={field} className="flex items-center justify-between">
              <span className="font-medium">{field}:</span>
              <span>
                {values.old} → {values.new}
              </span>
            </div>
          ))}
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setOpenConfirmDialog(false)}
            >
              Cancel
            </Button>
            <Button className="bg-black text-white" onClick={confirmUpdate}>
              Confirm Update
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};

const OrderInfoItem: React.FC<{
  icon: React.ReactNode;
  label: string;
  value: React.ReactNode;
}> = ({ icon, label, value }) => (
  <div className="flex items-center space-x-2">
    {icon}
    <span className="font-medium">{label}:</span>
    <span className="flex-grow text-gray-600">{value}</span>
  </div>
);

export default OrderInfoCardFinal;
