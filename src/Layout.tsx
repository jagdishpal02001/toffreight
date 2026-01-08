import React from "react";
import Footer from "./components/Footer";
import dynamic from "next/dynamic";
import { useRouter } from "next/router";

export default function Layout({ children }: { children: JSX.Element }) {
  const DynamicHeader = dynamic(() => import("./components/NavHeader"));
  const router = useRouter();
  const checkLayoutExclusion = () => {
    switch (router.pathname) {
      case "/login":
        return { header: 1, footer: null };
      case "/signup":
        return { header: 1, footer: null };
      case "/dashboard":
        return { header: null, footer: null };
      default:
        return { header: 1, footer: 1 };
    }
  };

  return (
    <>
      {checkLayoutExclusion().header && <DynamicHeader />}
      <main>{children}</main>
      {checkLayoutExclusion().footer && <Footer />}
    </>
  );
}
