import ApiContext from "@/contexts/APIContext/ApiContext";
import AppContext from "@/contexts/AppContext/AppContext";
import { APIEndpoints } from "@/Helpers/Constants";
import React, { Dispatch, SetStateAction, useContext } from "react";
import { useState, useEffect, useRef } from "react";
import { GenerateOtpResp } from "./ForgotPassword";

function FPF({
  otp,
  setOtp,
  handleOtpSubmit,
  stage,
  setVerifiedToken,
  otpId,
  GenerateOTP,
  usEmail,
}: {
  handleOtpSubmit: (verifiedTokens?: string) => void;
  otp: string[];
  setOtp: Dispatch<SetStateAction<string[]>>;
  stage: number;
  setVerifiedToken: Dispatch<SetStateAction<string>>;
  otpId: string;
  GenerateOTP(email?: string): Promise<GenerateOtpResp>;
  usEmail?: string;
}) {
  const { otpState, setOtpState } = useContext(AppContext);
  const { CallAPIEndpoint } = useContext(ApiContext);
  const [timer, setTimer] = useState<number>(120);
  const [error, setError] = useState<string>("");
  const [isVerifying, setIsVerifying] = useState<boolean>(false);
  const [attempts, setAttempts] = useState<number>(0);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Disable background scrolling when popup is visible
  //   useEffect(() => {
  //     if (otpState.renderOtpPopup) {
  //       // Save the current overflow value
  //       // const originalStyle = window.getComputedStyle(document.body).overflow;
  //       // Prevent scrolling on the body
  //       document.body.style.overflow = "hidden";
  //       // Optionally, focus on the popup for accessibility
  //       popupRef.current?.focus();
  //       // Cleanup function to reset the overflow when the popup is closed
  //       return () => {
  //         document.body.style.overflow = "scroll";
  //       };
  //     }
  //   }, [otpState.renderOtpPopup]);

  // Handle Escape key to close the popup
  //   useEffect(() => {
  //     const handleEscape = (e: KeyboardEvent) => {
  //       if (e.key === "Escape" && otpState.renderOtpPopup) {
  //         closePopup();
  //       }
  //     };

  //     window.addEventListener("keydown", handleEscape);
  //     return () => {
  //       window.removeEventListener("keydown", handleEscape);
  //     };
  //     // eslint-disable-next-line react-hooks/exhaustive-deps
  //   }, [otpState.renderOtpPopup]);

  // Automatically focus on the first OTP input when stage is "input"
  useEffect(() => {
    if (otpState.renderOtpPopup && stage === 2) {
      inputRefs.current[0]?.focus();
    }
  }, [otpState.renderOtpPopup, stage]);

  //   useEffect(() => {
  //     if (otpState.renderOtpPopup) {
  //       const loadingTimer = setTimeout(() => setStage("input"), 2000);
  //       return () => clearTimeout(loadingTimer);
  //     }
  //   }, [otpState.renderOtpPopup]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (timer > 0 && stage === 2) {
      interval = setInterval(() => setTimer((prev) => prev - 1), 1000);
    }
    return () => clearInterval(interval);
  }, [timer, stage]);

  const handleInput = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    setError("");

    if (value && index < 5 && inputRefs.current[index + 1]) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>,
  ) => {
    if (
      e.key === "Backspace" &&
      !otp[index] &&
      index > 0 &&
      inputRefs.current[index - 1]
    ) {
      inputRefs.current[index - 1]?.focus();
    }
    // Handle Tab key to trap focus within the popup
    if (e.key === "Tab") {
      handleTabKey(e, index);
    }
  };

  const handleTabKey = (e: React.KeyboardEvent, currentIndex: number) => {
    const totalInputs = otp.length;
    if (e.shiftKey) {
      // Shift + Tab
      if (currentIndex === 0) {
        e.preventDefault();
        inputRefs.current[totalInputs - 1]?.focus();
      }
    } else {
      // Tab
      if (currentIndex === totalInputs - 1) {
        e.preventDefault();
        inputRefs.current[0]?.focus();
      }
    }
  };

  const handleResend = async () => {
    const resp = await GenerateOTP(usEmail);
    if (resp?.otpId) {
      setTimer(120);
      setOtp(["", "", "", "", "", ""]);
      setError("");
      setAttempts(0);
    }
  };

  const handleSubmit = async () => {
    if (attempts >= 3) {
      setError("Maximum attempts reached. Please try again later.");
      return;
    }

    setIsVerifying(true);
    setError("");

    try {
      const validateOtpResp: { token: string } = await CallAPIEndpoint({
        name: APIEndpoints.generateOtp,
        method: "POST",
        useAuth: true,
        data: {
          otp: otp.join(""),
          otpId: otpId,
        },
      });
      if (validateOtpResp?.token) {
        setVerifiedToken(validateOtpResp.token);
        handleOtpSubmit(validateOtpResp.token);
      } else {
        setAttempts((prev) => prev + 1);
      }
    } catch (err) {
      console.error(err);
      setError(
        err?.message ? err?.message : "Network error. Please try again.",
      );
    } finally {
      setIsVerifying(false);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  useEffect(() => {
    if (otpState?.renderOtpPopup) openPopup();
    else closePopup();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [otpState.renderOtpPopup]);

  const openPopup = () => {
    if (otpState.otpEmail && otpState.otpFlowName) {
      setOtpState((prev) => {
        return { ...prev, renderOtpPopup: true };
      });
      //   setStage("loading"); // Reset stage to loading
      setOtp(["", "", "", "", "", ""]); // Reset OTP
      setTimer(120); // Reset timer
      setError(""); // Clear errors
      setAttempts(0); // Reset attempts
    }
  };

  const closePopup = () => {};

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-heading font-heading text-foreground">
          Verify Your Account
        </h2>
        <p className="text-accent mt-2 text-body">
          Enter the 6-digit code sent to your registered email&nbsp;{usEmail}
        </p>
      </div>

      <div className="flex justify-center space-x-2">
        {otp.map((digit, index) => (
          <input
            key={index}
            ref={(el) => {
              if (el) {
                inputRefs.current[index] = el;
              }
            }}
            type="text"
            inputMode="numeric"
            pattern="\d{1}"
            maxLength={1}
            value={digit}
            onChange={(e) => handleInput(index, e.target.value)}
            onKeyDown={(e) => handleKeyDown(index, e)}
            className="focus:border-ring focus:ring-ring/20 h-12 w-12 rounded-md border text-center text-lg font-semibold outline-none transition-all focus:ring-2"
            aria-label={`OTP digit ${index + 1}`}
          />
        ))}
      </div>

      {error && (
        <p className="text-center text-sm text-destructive" role="alert">
          {error}
        </p>
      )}

      <div className="text-accent text-center text-sm">
        Time remaining: {formatTime(timer)}
      </div>

      <div className="flex flex-col space-y-3">
        <button
          onClick={handleSubmit}
          disabled={otp.join("").length !== 6 || isVerifying || timer === 0}
          className="text-primary-foreground w-full rounded-md bg-black py-3 font-semibold text-white
                transition-all disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isVerifying ? "Loading..." : "Verify OTP"}
        </button>

        <button
          onClick={handleResend}
          disabled={timer > 0}
          className="disabled:text-accent text-black transition-colors hover:text-primary/80 disabled:cursor-not-allowed"
        >
          Resend OTP
        </button>
      </div>
    </div>
  );
}

export default FPF;
