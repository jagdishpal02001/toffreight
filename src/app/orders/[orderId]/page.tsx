"use client";
import React, { useState, useEffect, useContext } from "react";
import { Box, CircularProgress } from "@mui/material";
import { useParams } from "next/navigation";
import DefaultLayout from "@/components/Layouts/DefaultLayout";
import { APIEndpoints } from "@/Helpers/Constants";
import ApiContext from "@/contexts/APIContext/ApiContext";
import OrderNotFound from "./NotFound";
import OrderJourney from "@/components/Orders/OrderJourney";
import type { OrderData } from "@/interfaces/orders/Order";
import OrderInfoCardFinal from "@/components/Document/OderInfoCardFinal";
import DocumentLists from "@/components/Document/DocumentLists";
import ShowKYCDocuments from "@/components/Document/ShowKYCDocuments";
import ShowUploadedDocumentByAdmin from "@/components/Document/ShowUploadedDocumentByAdmin";

const OrderDetailsPage: React.FC = () => {
  const [orderData, setOrderData] = useState<OrderData | null>(null);
  const [orderNotFound, setOrderNotFound] = useState(false);
  const [loading, setLoading] = useState(true);
  const { orderId } = useParams();
  const { CallAPIEndpoint } = useContext(ApiContext);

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
      <OrderJourney currentStatus={orderData.status || ""} />
      <OrderInfoCardFinal
        setMainOrderData={setOrderData}
        orderData={orderData}
        isAdminPage={false}
      />
      <DocumentLists
        orderId={orderId as string}
        userId={orderData.userId}
        showIsRequested={true}
      />
      <ShowKYCDocuments userId={orderData.userId} />
      <ShowUploadedDocumentByAdmin
        userId={orderData.userId}
        showIsRequested={false}
      />
    </DefaultLayout>
  );
};

export default OrderDetailsPage;
