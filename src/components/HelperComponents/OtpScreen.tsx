import ApiContext from "@/contexts/APIContext/ApiContext";
import AppContext from "@/contexts/AppContext/AppContext";
import { APIEndpoints } from "@/Helpers/Constants";
import { CircularProgress } from "@mui/material";
import React, { useContext } from "react";
import { useState, useEffect, useRef } from "react";

type Stage = "loading" | "input" | "success" | "closed";

const OTPVerificationPopup = () => {
  const { otpState, setOtpState } = useContext(AppContext);
  const { CallAPIEndpoint } = useContext(ApiContext);
  //   const [isPopupVisible, setIsPopupVisible] = useState<boolean>(false); // State to control popup visibility
  const [stage, setStage] = useState<Stage>("loading");
  const [otp, setOtp] = useState<string[]>(["", "", "", "", "", ""]);
  const [timer, setTimer] = useState<number>(120);
  const [error, setError] = useState<string>("");
  const [isVerifying, setIsVerifying] = useState<boolean>(false);
  const [attempts, setAttempts] = useState<number>(0);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const popupRef = useRef<HTMLDivElement | null>(null); // Reference to the popup for focus management

  // Disable background scrolling when popup is visible
  useEffect(() => {
    if (otpState.renderOtpPopup) {
      // Save the current overflow value
      // const originalStyle = window.getComputedStyle(document.body).overflow;
      // Prevent scrolling on the body
      document.body.style.overflow = "hidden";
      // Optionally, focus on the popup for accessibility
      popupRef.current?.focus();
      // Cleanup function to reset the overflow when the popup is closed
      return () => {
        document.body.style.overflow = "scroll";
      };
    }
  }, [otpState.renderOtpPopup]);

  // Handle Escape key to close the popup
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && otpState.renderOtpPopup) {
        closePopup();
      }
    };

    window.addEventListener("keydown", handleEscape);
    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [otpState.renderOtpPopup]);

  // Automatically focus on the first OTP input when stage is "input"
  useEffect(() => {
    if (otpState.renderOtpPopup && stage === "input") {
      inputRefs.current[0]?.focus();
    }
  }, [otpState.renderOtpPopup, stage]);

  useEffect(() => {
    if (otpState.renderOtpPopup) {
      const loadingTimer = setTimeout(() => setStage("input"), 2000);
      return () => clearTimeout(loadingTimer);
    }
  }, [otpState.renderOtpPopup]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (timer > 0 && stage === "input") {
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

  const handleResend = () => {
    setTimer(120);
    setOtp(["", "", "", "", "", ""]);
    setError("");
    setAttempts(0);
    setStage("input");
    // Optionally, trigger OTP resend logic here
  };

  const handleSubmit = async () => {
    if (attempts >= 3) {
      setError("Maximum attempts reached. Please try again later.");
      return;
    }

    setIsVerifying(true);
    setError("");

    try {
      // Simulated verification
      await new Promise((resolve) => setTimeout(resolve, 1500));
      const enteredOtp = otp.join("");

      if (enteredOtp === "123456") {
        // Demo validation
        setStage("success");
      } else {
        setAttempts((prev) => prev + 1);
        setError("Invalid OTP. Please try again.");
      }
    } catch (err) {
      console.error(err);
      setError("Network error. Please try again.");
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
      CallAPIEndpoint({
        name: APIEndpoints.generateOtp,
        method: "POST",
        useAuth: true,
        urlExt: "",
      });
      setOtpState((prev) => {
        return { ...prev, renderOtpPopup: true };
      });
      setStage("loading"); // Reset stage to loading
      setOtp(["", "", "", "", "", ""]); // Reset OTP
      setTimer(120); // Reset timer
      setError(""); // Clear errors
      setAttempts(0); // Reset attempts
    }
  };

  const closePopup = () => {
    setOtpState((prev) => {
      return { ...prev, renderOtpPopup: false };
    });
    // setIsPopupVisible(false); // Hide the popup
    setStage("closed"); // Reset stage
  };

  function GradientCircularProgress() {
    return (
      <React.Fragment>
        <svg width={0} height={0}>
          <defs>
            <linearGradient id="my_gradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#e01cd5" />
              <stop offset="100%" stopColor="#1CB5E0" />
            </linearGradient>
          </defs>
        </svg>
        <CircularProgress
          sx={{ "svg circle": { stroke: "url(#my_gradient)" } }}
        />
      </React.Fragment>
    );
  }

  return (
    <>
      {/* Button to open the popup */}
      {/* <button
        onClick={openPopup}
        disabled={otpState.renderOtpPopup} // Prevent multiple popups
        className={`text-primary-foreground rounded-md bg-primary px-4 py-2 transition-colors hover:bg-primary/80 ${
          otpState.renderOtpPopup ? "cursor-not-allowed opacity-50" : ""
        }`}
      >
        Verify OTP
      </button> */}

      {/* Popup */}
      {otpState.renderOtpPopup && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
          aria-modal="true"
          role="dialog"
          // Make the overlay focusable for accessibility
          tabIndex={-1}
          ref={popupRef}
        >
          <div
            className="bg-card relative w-full max-w-md rounded-lg bg-white p-6 shadow-lg"
            // Ensure the popup container can receive focus
            tabIndex={0}
          >
            <div className="flex justify-end">
              <button
                onClick={closePopup}
                className="text-accent hover:text-destructive transition-colors"
                aria-label="Close popup"
              >
                Close
              </button>
            </div>

            {stage === "loading" && (
              <div className="flex flex-col items-center justify-center py-8">
                {/* You can replace this with an actual loader */}

                <div className="loader mb-4">
                  <GradientCircularProgress />
                </div>
                <p className="text-foreground mt-4">Generating OTP...</p>
              </div>
            )}

            {stage === "input" && (
              <div className="space-y-6">
                <div className="text-center">
                  <h2 className="text-heading font-heading text-foreground">
                    Verify Your Account
                  </h2>
                  <p className="text-accent mt-2 text-body">
                    Enter the 6-digit code sent to your registered contact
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
                  <p
                    className="text-destructive text-center text-sm"
                    role="alert"
                  >
                    {error}
                  </p>
                )}

                <div className="text-accent text-center text-sm">
                  Time remaining: {formatTime(timer)}
                </div>

                <div className="flex flex-col space-y-3">
                  <button
                    onClick={handleSubmit}
                    disabled={
                      otp.join("").length !== 6 || isVerifying || timer === 0
                    }
                    className="text-primary-foreground w-full rounded-md bg-primary py-3 font-semibold
                      transition-all disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {isVerifying ? "Loading..." : "Verify OTP"}
                  </button>

                  <button
                    onClick={handleResend}
                    disabled={timer > 0}
                    className="disabled:text-accent text-primary transition-colors hover:text-primary/80 disabled:cursor-not-allowed"
                  >
                    Resend OTP
                  </button>
                </div>
              </div>
            )}

            {stage === "success" && (
              <div className="py-8 text-center">
                <h2 className="text-heading font-heading text-foreground">
                  Verification Successful!
                </h2>
                <p className="text-accent mt-2 text-body">
                  Your account has been verified.
                </p>
                <button
                  onClick={closePopup}
                  className="text-primary-foreground mt-4 rounded-md bg-primary px-4 py-2 transition-colors hover:bg-primary/80"
                >
                  Close
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default OTPVerificationPopup;
