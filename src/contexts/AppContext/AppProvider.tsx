"use client";
import React, { ReactNode, useEffect, useState } from "react";
import AppContext, { IsLoadingRequired, OtpState } from "./AppContext";

function AppProvider({ children }: { children: ReactNode }) {
  const defaultDimensions = { width: 550, height: 500 };

  const [windowDimensions, setWindowDimensions] = useState(defaultDimensions);
  const [isLoadingRequired, setIsLoadingRequired] = useState<IsLoadingRequired>(
    {
      requestedDocuments: false,
      uploadedByAdmin: false,
      createdNewOrder: false,
    },
  );
  const [otpState, setOtpState] = useState<OtpState>({
    renderOtpPopup: false,
    otpFlowName: null,
    otpEmail: null,
    currentOtpFlowState: null,
  });

  useEffect(() => {
    function getWindowDimensions() {
      const { innerWidth: width, innerHeight: height } = window;
      return { width, height };
    }

    function handleResize() {
      setWindowDimensions(getWindowDimensions());
    }

    if (typeof window !== "undefined") {
      // Update dimensions after client has mounted
      setWindowDimensions(getWindowDimensions());
      window.addEventListener("resize", handleResize);
      return () => window.removeEventListener("resize", handleResize);
    }
  }, []);

  async function InitiateOtpFlow(journeyName: string, email: string) {
    console.log(journeyName, email);
  }

  return (
    <AppContext.Provider
      value={{
        screenDimension: windowDimensions,
        InitiateOtpFlow,
        otpState,
        setOtpState,
        isLoadingRequired,
        setIsLoadingRequired,
      }}
    >
      {/* {otpState?.renderOtpPopup &&
        otpState?.otpEmail &&
        otpState?.otpFlowName && <OtpScreen />} */}
      {children}
    </AppContext.Provider>
  );
}

export default AppProvider;
