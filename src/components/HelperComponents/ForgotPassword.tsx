import { OtpFlowType } from "@/contexts/AppContext/AppContext";
import {
  useState,
  useEffect,
  SetStateAction,
  Dispatch,
  useContext,
} from "react";
import FPF from "./FPF";
import ApiContext from "@/contexts/APIContext/ApiContext";
import { APIEndpoints } from "@/Helpers/Constants";
import { toast } from "react-toastify";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";

interface Errors {
  email?: string;
  otp?: string;
  password?: string;
  confirm?: string;
}

interface PasswordValidationResult {
  isValid: boolean;
  strength: number;
}

export interface GenerateOtpResp {
  otpId: string;
  message: string;
}

const ForgotPassword = ({
  setIsPopupVisible,
  isPopupVisible = false,
}: {
  setIsPopupVisible: Dispatch<SetStateAction<boolean>>;
  isPopupVisible: boolean;
}) => {
  const { CallAPIEndpoint } = useContext(ApiContext);
  const [stage, setStage] = useState<number>(1);
  const [email, setEmail] = useState<string>("");
  const [otp, setOtp] = useState<string[]>(["", "", "", "", "", ""]);
  const [newPassword, setNewPassword] = useState<string>("");
  const [confirmPassword, setConfirmPassword] = useState<string>("");
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [errors, setErrors] = useState<Errors>({});
  const [loading, setLoading] = useState<boolean>(false);
  const [timer, setTimer] = useState<number>(0);
  const [verifiedToken, setVerifiedToken] = useState<string | null>(null);
  const [otpId, setOtpId] = useState<string | null>(null);

  const validateEmail = (email: string): boolean => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const validatePassword = (password: string): PasswordValidationResult => {
    const hasUpper = /[A-Z]/.test(password);
    const hasLower = /[a-z]/.test(password);
    const hasNumber = /\d/.test(password);
    const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(password);
    const isLengthValid = password.length >= 8;

    return {
      isValid: hasUpper && hasLower && hasNumber && hasSpecial && isLengthValid,
      strength: [
        hasUpper,
        hasLower,
        hasNumber,
        hasSpecial,
        isLengthValid,
      ].filter(Boolean).length,
    };
  };

  const handleEmailSubmit = async () => {
    setErrors({});
    if (!validateEmail(email)) {
      setErrors({ email: "Please enter a valid email address" });
      return;
    }
    const resp = await GenerateOTP();
    if (resp?.otpId) {
      setStage(2);
      setTimer(30);
    }
  };

  const handleOtpSubmit = (): void => {
    setErrors({});
    if (
      otp.length !== 6 ||
      !/^\d+$/.test(
        otp?.[0] + otp?.[1] + otp?.[2] + otp?.[3] + otp?.[4] + otp?.[5],
      )
    ) {
      setErrors({ otp: "Please enter a valid 6-digit OTP" });
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStage(3);
    }, 1500);
  };

  const handlePasswordSubmit = async (): Promise<void> => {
    setErrors({});
    const { isValid } = validatePassword(newPassword);

    if (!isValid) {
      setErrors({ password: "Password does not meet requirements" });
      return;
    }

    if (newPassword !== confirmPassword) {
      setErrors({ confirm: "Passwords do not match" });
      return;
    }
    // setLoading(true);
    try {
      await CallAPIEndpoint({
        name: APIEndpoints.resetPassword,
        method: "POST",
        useAuth: true,
        data: {
          password: newPassword,
          otpToken: verifiedToken,
        },
      });
      setLoading(false);
      toast.success("Password reset successful!");
      setIsPopupVisible(false); // Close the popup after successful password reset
    } catch {
      toast.error("Something Went wrong !");
    }
  };

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (timer > 0) {
      interval = setInterval(() => setTimer((prev) => prev - 1), 1000);
    }
    return () => clearInterval(interval);
  }, [timer]);

  const getPasswordStrengthColor = (strength: number): string => {
    if (strength <= 2) return "bg-destructive";
    if (strength <= 4) return "bg-chart-4";
    return "bg-chart-2";
  };

  async function GenerateOTP(): Promise<GenerateOtpResp> {
    if (email) {
      try {
        const otpResp: GenerateOtpResp = await CallAPIEndpoint({
          name: APIEndpoints.generateOtp,
          method: "GET",
          useAuth: true,
          urlExt: `?email=${email}&type=${OtpFlowType.resetPassword}`,
        });
        if (otpResp?.otpId) setOtpId(otpResp.otpId);
        return otpResp;
      } catch (err) {
        toast.error(err?.message ? err?.message : "Your Email Doesn't Exist !");
        return err;
      }
    }
  }

  return (
    <>
      {isPopupVisible && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black  bg-opacity-50">
          <div className="bg-background w-full max-w-md rounded-lg bg-white p-8 shadow-lg">
            <div className="flex justify-end">
              <button
                onClick={() => setIsPopupVisible(false)}
                className="text-accent hover:text-primary"
              >
                &times;
              </button>
            </div>
            <h2 className="text-heading font-heading mb-6 text-center">
              {stage === 1
                ? "Forgot Password"
                : stage === 2
                  ? "Enter OTP"
                  : "Reset Password"}
            </h2>

            {stage === 1 && (
              <div className="space-y-4">
                <div className="relative">
                  <label
                    className="font-body mb-2 block text-sm"
                    htmlFor="email"
                  >
                    Email Address
                  </label>
                  <div className="relative">
                    <input
                      type="email"
                      id="email"
                      className="w-full rounded-md border py-2 pl-10 pr-4 outline-none focus:ring-2 focus:ring-primary"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email"
                    />
                  </div>
                  {errors.email && (
                    <p className="mt-1 text-sm text-destructive">
                      {errors.email}
                    </p>
                  )}
                </div>
                <button
                  onClick={handleEmailSubmit}
                  disabled={loading}
                  className="text-primary-foreground w-full rounded-md bg-black py-2 text-white transition-opacity hover:opacity-90 disabled:opacity-50"
                >
                  {loading ? "Sending..." : "Send OTP"}
                </button>
              </div>
            )}

            {stage === 2 && (
              <FPF
                handleOtpSubmit={handleOtpSubmit}
                otp={otp}
                setOtp={setOtp}
                stage={stage}
                setVerifiedToken={setVerifiedToken}
                otpId={otpId}
                GenerateOTP={GenerateOTP}
                usEmail={email}
              />
            )}

            {stage === 3 && (
              <div className="space-y-4">
                <div>
                  <label
                    className="font-body mb-2 block text-sm"
                    htmlFor="newPassword"
                  >
                    New Password
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      id="newPassword"
                      className="w-full rounded-md border py-2 pl-10 pr-12 outline-none focus:ring-2 focus:ring-primary"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="Enter new password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 transform"
                    >
                      {showPassword ? (
                        <VisibilityIcon />
                      ) : (
                        <VisibilityOffIcon />
                      )}
                    </button>
                  </div>
                  <div className="mt-2">
                    <div className="h-1 w-full overflow-hidden rounded-full bg-secondary">
                      <div
                        className={`h-full ${getPasswordStrengthColor(validatePassword(newPassword).strength)} transition-all duration-300`}
                        style={{
                          width: `${(validatePassword(newPassword).strength / 5) * 100}%`,
                        }}
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label
                    className="font-body mb-2 block text-sm"
                    htmlFor="confirmPassword"
                  >
                    Confirm Password
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      id="confirmPassword"
                      className="w-full rounded-md border py-2 pl-10 pr-12 outline-none focus:ring-2 focus:ring-primary"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Confirm new password"
                    />
                  </div>
                  {errors.confirm && (
                    <p className="mt-1 text-sm text-destructive">
                      {errors.confirm}
                    </p>
                  )}
                </div>

                <div className="space-y-1 text-sm">
                  <p>Password must contain:</p>
                  <ul className="text-accent list-disc space-y-1 pl-5">
                    <li
                      className={newPassword.length >= 8 ? "text-chart-2" : ""}
                    >
                      At least 8 characters
                    </li>
                    <li
                      className={
                        /[A-Z]/.test(newPassword) ? "text-chart-2" : ""
                      }
                    >
                      One uppercase letter
                    </li>
                    <li
                      className={
                        /[a-z]/.test(newPassword) ? "text-chart-2" : ""
                      }
                    >
                      One lowercase letter
                    </li>
                    <li
                      className={/\d/.test(newPassword) ? "text-chart-2" : ""}
                    >
                      One number
                    </li>
                    <li
                      className={
                        /[!@#$%^&*(),.?":{}|<>]/.test(newPassword)
                          ? "text-chart-2"
                          : ""
                      }
                    >
                      One special character
                    </li>
                  </ul>
                </div>

                <button
                  onClick={handlePasswordSubmit}
                  disabled={loading}
                  className="text-primary-foreground w-full rounded-md bg-black py-2 text-white transition-opacity hover:opacity-90 disabled:opacity-50"
                >
                  {loading ? "Resetting..." : "Reset Password"}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default ForgotPassword;
