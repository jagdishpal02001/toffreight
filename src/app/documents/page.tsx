"use client"
import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";
import DefaultLayout from "@/components/Layouts/DefaultLayout";
import UserContext from "@/contexts/UserContext/UserContext";
import React, { useContext } from "react";
import ShowKYCDocuments from "@/components/Document/ShowKYCDocuments";

function DocumentPage() {
  const {user} = useContext(UserContext);
  return (
    <DefaultLayout>
      <Breadcrumb pageName="Documents" />
      <div className="flex flex-col gap-10">
        <ShowKYCDocuments userId={user?.id} />
      </div>
    </DefaultLayout>
  );
}

export default DocumentPage;
