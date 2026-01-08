"use client";
import React, { useContext, useEffect, useState } from "react";
import headerStyles from "../styles/navHeader.module.css";
import LogoImage from "../../public/Logo.svg";
import AppContext from "@/contexts/AppContext/AppContext";
import DrawerMenu from "./DrawerMenu";
import { useRouter, usePathname } from "next/navigation";
import UserContext from "@/contexts/UserContext/UserContext";
import { handleSignOut } from "./HelperComponents/Logout";
import { toast } from "react-toastify";

function NavHeader() {
  const [isScrollOnTop, setIsScrollOnTop] = useState(true);
  const { screenDimension } = useContext(AppContext);
  const { user } = useContext(UserContext);

  const router = useRouter();
  const pathname = usePathname();

  function scrollEvent() {
    if (window.pageYOffset <= 10) {
      setIsScrollOnTop(true);
    } else {
      setIsScrollOnTop(false);
    }
  }

  useEffect(() => {
    if (typeof window !== "undefined") {
      window.addEventListener("scroll", scrollEvent);
      return () => window.removeEventListener("scroll", scrollEvent);
    }
  }, []);

  // Optional: Determine screen size once windowDimensions have been updated
  const isSmallScreen = screenDimension.width <= 576;

  return (
    <section
      className={headerStyles.headerContainer}
      style={
        !isScrollOnTop
          ? isSmallScreen
            ? { padding: "12px 45px" }
            : { padding: "12px 80px" }
          : {}
      }
    >
      <div className="flex gap-[30px]">
        <img
          className={headerStyles.logoImage}
          onClick={(e) => {
            e.preventDefault();
            router.push("/");
          }}
          src={LogoImage.src}
          alt="Logo_Image"
          style={{
            margin:
              pathname !== "/login" && pathname !== "/signup"
                ? "initial"
                : "auto",
            cursor: "pointer",
          }}
        />
        {screenDimension.width > 950 && (
          <div className={headerStyles.pageLinks}>
            <button>Tools</button>
            <button onClick={() => router.push("/services")}>Services</button>
            <button onClick={() => router.push("/contact-us")}>
              Contact Us
            </button>
          </div>
        )}
      </div>
      {pathname !== "/login" &&
        pathname !== "/signup" &&
        (screenDimension.width <= 950 ? (
          <DrawerMenu />
        ) : (
          <div className={headerStyles.headerOptions}>
            {/* <div className={headerStyles.pageLinks}>
              <button>Tools</button>
              <button onClick={() => router.push("/services")}>Services</button>
              <button onClick={() => router.push("/contact-us")}>
                Contact Us
              </button>
            </div> */}
            {user && user.id ? (
              <div className={headerStyles.navButtons}>
                <button
                  onClick={() => {
                    router.push("/dashboard");
                  }}
                >
                  {"Dashboard"}
                </button>
                <button
                  onClick={() => {
                    handleSignOut();
                  }}
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className={headerStyles.navButtons}>
                <button
                  onClick={() =>
                    toast.warn("Sorry ! Some Features are disabled.")
                  }
                >
                  Tracking
                </button>
                <button
                  onClick={() => {
                    router.push("/login");
                  }}
                >
                  Sign In
                </button>
              </div>
            )}
          </div>
        ))}
    </section>
  );
}

export default NavHeader;
