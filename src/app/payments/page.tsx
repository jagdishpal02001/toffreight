import DefaultLayout from "@/components/Layouts/DefaultLayout";
import OrdersPendingPayment from "@/components/Orders/OrdersPendingPayment";
import React from "react";

function page() {
  return (
    <DefaultLayout>
      <OrdersPendingPayment />
    </DefaultLayout>
  );
}

export default page;
