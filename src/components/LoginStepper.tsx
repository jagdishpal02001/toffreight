"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import axios, {  isAxiosError } from "axios";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation"; 

import { ChevronLeft, Mail, Phone, ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

// API URL base (set your appropriate URL)
const apiURL = process.env.NEXT_PUBLIC_APIURL || "";

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? "100%" : "-100%",
    opacity: 0,
  }),
  center: { x: 0, opacity: 1 },
  exit: (direction: number) => ({
    x: direction < 0 ? "100%" : "-100%",
    opacity: 0,
  }),
};

type VerifyOTPResponse = {
  data: {
    token: string;
  };
  token:string;
};

export default function LoginStepper() {
  // Step and animation states
  const [currentStep, setCurrentStep] = useState(1);
  const [direction, setDirection] = useState(0);

  // Primary identifier (email or mobile) states
  const [identifier, setIdentifier] = useState("");
  const [isEmail, setIsEmail] = useState<boolean | null>(null);

  // OTP for primary field and missing field OTP
  const [otp, setOtp] = useState("");
  const [missingOtp, setMissingOtp] = useState("");

  // Fields for new user signup flow
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");

  // OTP tokens received after successful OTP verification
  const [otpTokenEmail, setOtpTokenEmail] = useState("");
  const [otpTokenMobile, setOtpTokenMobile] = useState("");

  // OTP tokens ID received after requesting otp.
  const [otpTokenIDEmail, setOtpTokenIDEmail] = useState("");
  const [otpTokenIDMobile, setOtpTokenIDMobile] = useState("");
  const [otpTokenID2, setOtpTokenID2] = useState("");

  // Name fields for signup
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");

  // Flag to mark if the user is already registered
  const [isExistingUser, setIsExistingUser] = useState(false);

  // Error message to be displayed if an API error occurs
  const [errorMessage, setErrorMessage] = useState("");

  const router = useRouter();

  // Detect whether identifier is an email or phone based on a simple check
  useEffect(() => {
    if (!identifier.trim()) {
      setIsEmail(null);
      return;
    }
    const isNumeric = /^\+?\d+$/.test(identifier);
    setIsEmail(!isNumeric); // if not purely numeric, treat as an email
  }, [identifier]);

  // Helper to advance step with animation
  const goToStep = (step: number) => {
    setDirection(1);
    setCurrentStep(step);
    setErrorMessage("");
  };

  // Clear error when user goes back
  const handleBack = () => {
    if (currentStep > 1) {
      setDirection(-1);
      setCurrentStep((prev) => prev - 1);
      setErrorMessage("");
    }
  };

  // Step 1: Submit identifier (email or mobile) to get OTP auto-sent
  const handleStep1 = async () => {
    if (!identifier) return;
    // Save the provided identifier into the right state:
    if (isEmail) {
      setEmail(identifier);
    } else {
      setMobile(identifier);
    }
    try {
      const response = await axios.post(apiURL + "/auth/one", {
        [isEmail ? "email" : "mobileNumber"]: identifier,
      });
      // Response format expected: { isRegistered: boolean, otpId: string, isEmail: boolean }
      setIsExistingUser(response.data.isRegistered);
      if (response.data.isEmail) {
        setOtpTokenIDEmail(response.data.otpId);
      } else {
        setOtpTokenIDMobile(response.data.otpId);
      }
      goToStep(2);
    } catch (err) {
      if (isAxiosError(err)) {
        setErrorMessage(err.response?.data?.message || "Something went wrong!");
        console.error("Axios error in /auth/one:", err);
      } else {
        setErrorMessage("An unexpected error occurred!");
        console.error("Unknown error in /auth/one:", err);
      }
    }
  };

  // Step 2: Verify the primary OTP
  const handleStep2 = async () => {
    if (!otp) return;

    if (isExistingUser) {
      // Existing user log in
      try {
        const loginFormData = {
          [isEmail ? "email" : "mobileNumber"]: identifier,
          otp,
          type: 'otp',
          otpId: isEmail ? otpTokenIDEmail : otpTokenIDMobile,
        };

        await signIn("credentials", {
          ...loginFormData,
          redirect: false,
          callbackUrl: "/dashboard",
        });

        goToStep(6);
      } catch (err) {
        if (isAxiosError(err)) {
          setErrorMessage(err.response?.data?.message || "Login failed!");
          console.error("Axios error in /auth/login:", err);
        } else {
          setErrorMessage("An unexpected error occurred!");
          console.error("Unknown error in /auth/login:", err);
        }
      }
    } else {
      // New user, verify OTP from primary field
      try {
        const response = await axios.post<VerifyOTPResponse>(apiURL + "/auth/otp", {
          [isEmail ? "email" : "mobile"]: identifier,
          otp,
          otpId: isEmail ? otpTokenIDEmail : otpTokenIDMobile,
        });
        // Save the otpToken in the corresponding state
        if (isEmail) {
          setOtpTokenEmail(response.data?.token);
        } else {
          setOtpTokenMobile(response.data?.token);
        }
        goToStep(3);
      } catch (err) {
        if (isAxiosError(err)) {
          setErrorMessage(err.response?.data?.message || "OTP verification failed!");
          console.error("Axios error in /auth/otp (primary field):", err);
        } else {
          setErrorMessage("An unexpected error occurred!");
          console.error("Unknown error in /auth/otp (primary field):", err);
        }
      }
    }
  };

  // Step 3: Collect missing field (if primary was email then ask for mobile, and vice versa)
  const handleStep3 = async () => {
    // Validate missing field: if primary is email, then mobile must be provided; else, provide email.
    if ((isEmail && !mobile.trim()) || (!isEmail && !email.trim())) return;

    const fieldKey = isEmail ? "mobileNumber" : "email";
    const fieldValue = isEmail ? mobile : email;
    try {
      const otpTokenID2Data = await axios.get(apiURL + `/auth/otp?type=signup&${fieldKey}=${encodeURIComponent(fieldValue)}`);
      setOtpTokenID2(otpTokenID2Data.data.otpId);
      goToStep(4);
    } catch (err) {
      if (isAxiosError(err)) {
        setErrorMessage(err.response?.data?.message || "Failed to send OTP for missing field!");
        console.error("Axios error requesting OTP for missing field:", err);
      } else {
        setErrorMessage("An unexpected error occurred!");
        console.error("Unknown error requesting OTP for missing field:", err);
      }
    }
  };

  // Step 4: Verify OTP for missing field
  const handleStep4 = async () => {
    if (!missingOtp.trim()) return;
    const fieldKey = isEmail ? "mobile" : "email";
    const fieldValue = isEmail ? mobile : email;
    try {
      const response = await axios.post(apiURL + "/auth/otp", {
        [fieldKey]: fieldValue,
        otp: missingOtp,
        otpId: otpTokenID2,
      });
      if (isEmail) {
        setOtpTokenMobile(response.data.token);
      } else {
        setOtpTokenEmail(response.data.token);
      }
      goToStep(5);
    } catch (err) {
      if (isAxiosError(err)) {
        setErrorMessage(err.response?.data?.message || "Failed to verify missing field OTP!");
        console.error("Axios error in /auth/otp (missing field):", err);
      } else {
        setErrorMessage("An unexpected error occurred!");
        console.error("Unknown error in /auth/otp (missing field):", err);
      }
    }
  };

  // Step 5: Complete Signup using collected data
  const handleStep5 = async () => {
    if (!firstName.trim() || !lastName.trim()) return;

    const payload = {
      name: `${firstName.trim()} ${lastName.trim()}`,
      email,
      mobileNumber: mobile,
      otpEmailToken: otpTokenEmail,
      otpMobileToken: otpTokenMobile,
    };

    try {
      await signIn("credentials", {
        ...payload,
        redirect: false,
        callbackUrl: "/dashboard",
      });

      goToStep(6);
    } catch (err) {
      if (isAxiosError(err)) {
        setErrorMessage(err.response?.data?.message || "Signup failed!");
        console.error("Axios error in /auth/signup:", err);
      } else {
        setErrorMessage("An unexpected error occurred!");
        console.error("Unknown error in /auth/signup:", err);
      }
    }
  };

  // Single next-handler based on current step
  const handleNext = async () => {
    setErrorMessage("");
    if (currentStep === 1) {
      await handleStep1();
    } else if (currentStep === 2) {
      await handleStep2();
    } else if (currentStep === 3) {
      await handleStep3();
    } else if (currentStep === 4) {
      await handleStep4();
    } else if (currentStep === 5) {
      await handleStep5();
    }
  };

  return (
    <>
      <div
        style={{
          background: "linear-gradient(to bottom, #000000 0%, #000000 20%, #ffffff 100%)",
          width: "100%",
          height: "100%",
          position: "absolute",
        }}
      ></div>
      <div
        className="mx-auto w-full max-w-md overflow-hidden rounded-xl bg-white shadow-lg"
        style={{ transform: "translateY(50%)" }}
      >
        {/* Progress bar */}
        <div className="h-1 w-full bg-gray-100">
          <div
            className="h-1 bg-black transition-all duration-300 ease-in-out"
            style={{ width: `${(currentStep / 6) * 100}%` }}
          />
        </div>
        <div className="p-8">
          {/* Header */}
          <div className="mb-6 flex items-center">
            {currentStep > 1 && (
              <Button variant="ghost" size="icon" onClick={handleBack} className="mr-2">
                <ChevronLeft className="h-5 w-5" />
              </Button>
            )}
            <h2 className="text-2xl font-bold">
              {currentStep === 1 && "Welcome"}
              {currentStep === 2 && "Verify your identity"}
              {currentStep === 3 &&
                (isEmail ? "Enter your mobile number" : "Enter your email address")}
              {currentStep === 4 && "Verify the code"}
              {currentStep === 5 && "Complete your profile"}
              {currentStep === 6 && "Success"}
            </h2>
          </div>

          {/* Display error message if any */}
          {errorMessage && (
            <div className="mb-4 rounded bg-red-100 p-2 text-red-600">{errorMessage}</div>
          )}

          {/* Step content with animations */}
          <div className="relative h-[300px]">
            <AnimatePresence custom={direction} initial={false}>
              <motion.div
                key={currentStep}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ type: "tween", duration: 0.3 }}
                className="absolute w-full"
              >
                {/* Step 1: Enter email or phone */}
                {currentStep === 1 && (
                  <div className="space-y-6">
                    <p className="text-gray-600">
                      Enter your email or phone number to continue
                    </p>
                    <div className="space-y-2">
                      <Label htmlFor="identifier">Email or Phone</Label>
                      <div className="relative">
                        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                          {isEmail === true && <Mail className="h-5 w-5 text-gray-400" />}
                          {isEmail === false && <Phone className="h-5 w-5 text-gray-400" />}
                        </div>
                        <Input
                          id="identifier"
                          type="text"
                          value={identifier}
                          onChange={(e) => setIdentifier(e.target.value)}
                          className={`px-6 pl-10 ${isEmail !== null ? "border-black" : ""}`}
                          placeholder="Email or phone number"
                        />
                      </div>
                      {isEmail !== null && (
                        <p className="text-sm text-gray-500">
                          We detected you entered a {isEmail ? "email address" : "phone number"}
                        </p>
                      )}
                    </div>
                    <Button
                      onClick={handleNext}
                      className={`w-full bg-black hover:bg-gray-800 ${
                        identifier ? "text-white" : "text-gray-400"
                      }`}
                      disabled={!identifier || isEmail === null}
                    >
                      Continue <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                )}

                {/* Step 2: Enter OTP for primary field */}
                {currentStep === 2 && (
                  <div className="space-y-6">
                    <p className="text-gray-600">
                      We&apos;ve sent a verification code to your {isEmail ? "email" : "phone"}
                    </p>
                    <div className="space-y-2">
                      <Label htmlFor="otp">Verification Code</Label>
                      <Input
                        id="otp"
                        type="text"
                        value={otp}
                        onChange={(e) => setOtp(e.target.value)}
                        className="text-center text-xl tracking-widest"
                        placeholder="Enter code"
                        maxLength={6}
                      />
                    </div>
                    <Button
                      onClick={handleNext}
                      className={`w-full bg-black hover:bg-gray-800 ${
                        otp ? "text-white" : "text-gray-400"
                      }`}
                      disabled={!otp}
                    >
                      Verify <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                )}

                {/* Step 3: Enter missing field */}
                {currentStep === 3 && (
                  <div className="space-y-6">
                    <p className="text-gray-600">
                      Please enter your {isEmail ? "mobile number" : "email address"} to continue
                    </p>
                    <div className="space-y-2">
                      <Label htmlFor={isEmail ? "mobile" : "email"}>
                        {isEmail ? "Mobile Number" : "Email Address"}
                      </Label>
                      <div className="relative">
                        {isEmail ? (
                          <Phone className="pointer-events-none absolute inset-y-0 left-0 h-5 w-5 text-gray-400 pl-3" />
                        ) : (
                          <Mail className="pointer-events-none absolute inset-y-0 left-0 h-5 w-5 text-gray-400 pl-3" />
                        )}
                        <Input
                          id={isEmail ? "mobile" : "email"}
                          type={isEmail ? "tel" : "email"}
                          value={isEmail ? mobile : email}
                          onChange={(e) =>
                            isEmail ? setMobile(e.target.value) : setEmail(e.target.value)
                          }
                          className="pl-10"
                          placeholder={isEmail ? "Enter your mobile number" : "your@email.com"}
                        />
                      </div>
                    </div>
                    <Button
                      onClick={handleNext}
                      className={`w-full bg-black hover:bg-gray-800 ${
                        (isEmail ? mobile : email) ? "text-white" : "text-gray-400"
                      }`}
                      disabled={!(isEmail ? mobile : email)}
                    >
                      Continue <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                )}

                {/* Step 4: Verify OTP for missing field */}
                {currentStep === 4 && (
                  <div className="space-y-6">
                    <p className="text-gray-600">
                      We&apos;ve sent a verification code to your {isEmail ? "mobile" : "email"}
                    </p>
                    <div className="space-y-2">
                      <Label htmlFor="missingOtp">Verification Code</Label>
                      <Input
                        id="missingOtp"
                        type="text"
                        value={missingOtp}
                        onChange={(e) => setMissingOtp(e.target.value)}
                        className="text-center text-xl tracking-widest"
                        placeholder="Enter code"
                        maxLength={6}
                      />
                    </div>
                    <Button
                      onClick={handleNext}
                      className={`w-full bg-black hover:bg-gray-800 ${
                        missingOtp ? "text-white" : "text-gray-400"
                      }`}
                      disabled={!missingOtp}
                    >
                      Verify <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                )}

                {/* Step 5: Complete your profile */}
                {currentStep === 5 && (
                  <div className="space-y-6">
                    <p className="text-gray-600">
                      Almost there! Tell us your name to complete your profile
                    </p>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="firstName">First Name</Label>
                        <Input
                          id="firstName"
                          type="text"
                          value={firstName}
                          onChange={(e) => setFirstName(e.target.value)}
                          placeholder="First name"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName">Last Name</Label>
                        <Input
                          id="lastName"
                          type="text"
                          value={lastName}
                          onChange={(e) => setLastName(e.target.value)}
                          placeholder="Last name"
                        />
                      </div>
                    </div>
                    <Button
                      onClick={handleNext}
                      className={`w-full bg-black hover:bg-gray-800 ${
                        firstName && lastName ? "text-white" : "text-gray-400"
                      }`}
                      disabled={!(firstName && lastName)}
                    >
                      Complete Sign Up <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                )}

                {/* Step 6: Success */}
                {currentStep === 6 && (
                  <div className="space-y-6 text-center">
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-black">
                      <Check className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold">
                      {isExistingUser ? "Welcome back!" : "Account created!"}
                    </h3>
                    <p className="text-gray-600">
                      {isExistingUser
                        ? "You have successfully logged in to your account."
                        : "Your account has been created successfully."}
                    </p>
                    <Button
                      className="w-full bg-black text-white hover:bg-gray-800"
                      onClick={() => router.push('/dashboard')}
                    >
                      Continue to Dashboard
                    </Button>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </>
  );
}
