"use client";
import React, { useEffect, useState } from "react";
import Loader from "@/components/common/Loader";
import AppProvider from "@/contexts/AppContext/AppProvider";
import Script from "next/script";
import dynamic from "next/dynamic";
import { SessionProvider } from "next-auth/react";
import { usePathname } from "next/navigation";
import ApiProvider from "@/contexts/APIContext/ApiProvider";
import UserProvider from "@/contexts/UserContext/UserProvider";
import { Flip, ToastContainer } from "react-toastify";
import "jsvectormap/dist/jsvectormap.css";
import "flatpickr/dist/flatpickr.min.css";
import "@/css/satoshi.css";
import "@/css/style.css";
import "@/styles/globals.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "react-phone-input-2/lib/style.css";
import NewFooter from "@/components/NewFooter";
import { Exo } from "next/font/google";
import { createTheme, ThemeProvider } from "@mui/material";
const ExoFont = Exo({
  weight: "400",
  subsets: ["latin"],
});

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const DynamicHeader = dynamic(() => import("@/components/NavHeader"));
  const pathname = usePathname();
  const checkLayoutExclusion = () => {
    switch (pathname) {
      case "/":
        return { header: true, footer: true };
      case "/login":
        return { header: true, footer: false };
      case "/signup":
        return { header: true, footer: false };
      case "/dashboard":
        return { header: false, footer: false };
      case "/requestQuote":
        return { header: true, footer: true };
      case "/services":
        return { header: true, footer: true };
      case "/contact-us":
        return { header: true, footer: true };
      default:
        return { header: false, footer: false };
    }
  };

  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    setTimeout(() => setLoading(false), 1000);
  }, []);

  const theme = createTheme({
    typography: {
      fontFamily: ExoFont.style.fontFamily,
    },
  });

  return (
    <div className={ExoFont.className}>
      <SessionProvider>
        <ApiProvider>
          <AppProvider>
            <UserProvider>
              <ThemeProvider theme={theme}>
                {checkLayoutExclusion().header && <DynamicHeader />}
                {loading ? <Loader /> : children}
                {checkLayoutExclusion().footer && <NewFooter />}
              </ThemeProvider>
              <ToastContainer
                position="top-right"
                autoClose={2000}
                hideProgressBar
                newestOnTop={false}
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="dark"
                transition={Flip}
              />
            </UserProvider>
          </AppProvider>
        </ApiProvider>
      </SessionProvider>
      <Script src="https://cdn.jsdelivr.net/npm/react/umd/react.production.min.js" />
      <Script src="https://unpkg.com/maplibre-gl@latest/dist/maplibre-gl.js" />
    </div>
  );
}
