"use client";
import DefaultLayout from "@/components/Layouts/DefaultLayout";
import CompletedOrders from "@/components/Orders/CompletedOrders";

const TablesPage = () => {
  return (
    <DefaultLayout>
      <CompletedOrders />
    </DefaultLayout>
  );
};

export default TablesPage;
