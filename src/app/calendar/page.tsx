"use client";
import DefaultLayout from "@/components/Layouts/DefaultLayout";
import CalendarOrders from "@/components/Calender";
import { OrderData } from "@/interfaces/orders/Order";
import { useState, useEffect, useContext } from "react";
import { APIEndpoints } from "@/Helpers/Constants";
import ApiContext from "@/contexts/APIContext/ApiContext";

const CalendarPage = () => {
  const [orders, setOrders] = useState<OrderData[]>([]);
  const { CallAPIEndpoint } = useContext(ApiContext);

  async function FetchMyOrders() {
    CallAPIEndpoint({
      name: APIEndpoints.createNewOrder,
      method: "GET",
      useAuth: true,
    }).then((resp: OrderData[]) => {
      setOrders(resp);
    });
  }

  useEffect(() => {
    FetchMyOrders();
  }, []);

  return (
    <DefaultLayout>
      <CalendarOrders orders={orders} />
    </DefaultLayout>
  );
};

export default CalendarPage;
