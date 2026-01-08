"use client";
import React, { useContext, useEffect, useState } from "react";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import { APIEndpoints, getCookie, removeCookie } from "@/Helpers/Constants";
import ApiContext from "@/contexts/APIContext/ApiContext";
import { useRouter } from "next/navigation";
import AppContext from "@/contexts/AppContext/AppContext";
// import axios from "axios";
export default function DefaultLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { CallAPIEndpoint } = useContext(ApiContext);
  const { setIsLoadingRequired } = useContext(AppContext);
  const router = useRouter();
  useEffect(() => {
    if (typeof localStorage !== "undefined") {
      const pendingOrder = localStorage.getItem("uncOrder");
      if (pendingOrder) {
        localStorage.removeItem("uncOrder");
        const payLoad: {
          containerType: string;
          from: string;
          to: string;
          scheduledDate: string;
          provider: string;
          estPrice: number;
        } = JSON.parse(pendingOrder);
        CallAPIEndpoint({
          method: "POST",
          name: APIEndpoints.createNewOrder,
          useAuth: true,
          data: {
            containerType: payLoad.containerType,
            from: payLoad.from,
            to: payLoad.to,
            scheduledDate: new Date(
              payLoad.scheduledDate as string,
            ).toISOString(),
            provider: payLoad.provider,
            estPrice: payLoad.estPrice,
          },
        })
          .then(() => {
            setIsLoadingRequired((prev) => {
              return { ...prev, createdNewOrder: true };
            });
            router.push("/orders");
          })
          .catch((err) => {
            console?.error(err);
          });
      }
    }
  }, []);

  useEffect(() => {
    if (typeof document !== "undefined") {
      const redirectionCookie = getCookie("redirect-url", document?.cookie);
      if (redirectionCookie) {
        removeCookie("redirect-url");
        router.push(redirectionCookie);
      }
    }
  }, []);

  const [sidebarOpen, setSidebarOpen] = useState(false);
  return (
    <>
      {/* <!-- ===== Page Wrapper Start ===== --> */}
      <div className="flex">
        {/* <!-- ===== Sidebar Start ===== --> */}
        <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
        {/* <!-- ===== Sidebar End ===== --> */}

        {/* <!-- ===== Content Area Start ===== --> */}
        <div className="relative flex flex-1 flex-col lg:ml-72.5">
          {/* <!-- ===== Header Start ===== --> */}
          <Header sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
          {/* <!-- ===== Header End ===== --> */}

          {/* <!-- ===== Main Content Start ===== --> */}
          <main>
            <div className="mx-auto max-w-screen-2xl p-4 md:p-6 2xl:p-10">
              {children}
            </div>
          </main>
          {/* <!-- ===== Main Content End ===== --> */}
        </div>
        {/* <!-- ===== Content Area End ===== --> */}
      </div>
      {/* <!-- ===== Page Wrapper End ===== --> */}
    </>
  );
}
