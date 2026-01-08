"use client";

import React, { useState, useEffect, useContext } from "react";
import { Box, CircularProgress } from "@mui/material";
import { useParams } from "next/navigation";
import DefaultLayout from "@/components/Layouts/DefaultLayout";
import { APIEndpoints } from "@/Helpers/Constants";
import ApiContext from "@/contexts/APIContext/ApiContext";
import OrderNotFound from "./NotFound";
import OrderJourney from "@/components/Orders/OrderJourney";
import ConfirmDialog from "@/components/Orders/ConfirmDialog";
import { toast } from "react-toastify";
import { OrderData } from "@/interfaces/orders/Order";
import DocumentLists from "@/components/Document/DocumentLists";
import AdminDocumentManager from "@/components/Document/AdminDocumentManager";
import OrderInfoCardFinal from "@/components/Document/OderInfoCardFinal";
import ShowUploadedDocumentByAdmin from "@/components/Document/ShowUploadedDocumentByAdmin";

const OrderDetailsPage: React.FC = () => {
  const [orderData, setOrderData] = useState<OrderData | null>(null);
  const [orderNotFound, setOrderNotFound] = useState(false);
  const [loading, setLoading] = useState(true);
  const [openConfirmDialog, setOpenConfirmDialog] = useState(false);
  const { orderId } = useParams();
  const { CallAPIEndpoint } = useContext(ApiContext);

  // Editable fields state
  const [newStatus, setNewStatus] = useState<string>("");
  const [newActualPrice, setNewActualPrice] = useState<number | null>(null);

  useEffect(() => {
    setLoading(true);
    CallAPIEndpoint({
      method: "GET",
      name: APIEndpoints.getOneOrder,
      urlExt: `/${orderId}`,
      useAuth: true,
    })
      .then((resp: OrderData) => {
        if (resp && resp.id) {
          setOrderData(resp);
          setNewStatus(resp.status);
          setNewActualPrice(resp.actualPrice);
        } else {
          setOrderNotFound(true);
        }
        setLoading(false);
      })
      .catch(() => {
        setOrderNotFound(true);
        setLoading(false);
      });
  }, [orderId, CallAPIEndpoint]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setOpenConfirmDialog(true);
  };

  const handleConfirmUpdate = () => {
    if (!orderData) return;

    // Build an object with only the changed fields.
    const dataToUpdate: Partial<OrderData> = {};

    // Check if the status has changed.
    if (newStatus !== orderData.status) {
      dataToUpdate["status"] = newStatus;
    }

    // Check if the actual price has changed.
    if (newActualPrice !== orderData.actualPrice) {
      dataToUpdate["actualPrice"] = newActualPrice;
    }

    // If nothing has changed, do not call the update API.
    if (Object.keys(dataToUpdate).length === 0) {
      setOpenConfirmDialog(false);
      toast.info("No changes detected. Update not required.");
      return;
    }

    // Call the update API with only the changed fields.
    CallAPIEndpoint({
      method: "PATCH",
      name: APIEndpoints.updateOrder,
      urlExt: `/${orderData.id}`,
      useAuth: true,
      data: dataToUpdate,
    })
      .then(() => {
        // Merge the updated fields into the existing orderData.
        setOrderData((prev) => (prev ? { ...prev, ...dataToUpdate } : prev));
        setOpenConfirmDialog(false);
        toast.success("Order updated successfully!");
      })
      .catch((err) => {
        setOpenConfirmDialog(false);
        toast.error(err?.message || "Failed to update order!");
      });
  };

  const handleCancelUpdate = () => {
    setOpenConfirmDialog(false);
  };

  if (loading) {
    return (
      <DefaultLayout>
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            minHeight: "50vh",
          }}
        >
          <CircularProgress />
        </Box>
      </DefaultLayout>
    );
  }

  if (orderNotFound || !orderData) {
    return (
      <DefaultLayout>
        <OrderNotFound orderId={orderId as string} />
      </DefaultLayout>
    );
  }

  return (
    <DefaultLayout>
      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{ maxWidth: 1200, mx: "auto", p: { xs: 2, md: 4 } }}
      ></Box>
      <OrderJourney currentStatus={orderData.status || ""} />

      <OrderInfoCardFinal
        orderData={orderData}
        isAdminPage={true}
        setMainOrderData={setOrderData}
      />
      <AdminDocumentManager
        userId={orderData.userId}
        orderId={orderId as string}
      />

      <DocumentLists
        orderId={orderId as string}
        userId={orderData.userId}
        showIsRequested={true}
      />
      <DocumentLists
        orderId={orderId as string}
        userId={orderData.userId}
        showIsRequested={false}
      />
      <ShowUploadedDocumentByAdmin
        userId={orderData.userId}
        showIsRequested={false}
      />

      <ConfirmDialog
        open={openConfirmDialog}
        onClose={handleCancelUpdate}
        onConfirm={handleConfirmUpdate}
        actualPrice={newActualPrice}
        status={newStatus}
      />
    </DefaultLayout>
  );
};

export default OrderDetailsPage;
