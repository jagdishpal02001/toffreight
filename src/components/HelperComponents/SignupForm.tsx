import React, { useContext, useState } from "react";
import LoginStyles from "../../styles/loginComponent.module.css";
import { Button } from "@mui/material";
import ApiContext from "@/contexts/APIContext/ApiContext";
import { useForm } from "react-hook-form";
import PhoneInput, { CountryData } from "react-phone-input-2";
import FormFieldError from "./FormFieldError";
import { CountryCode, parsePhoneNumberFromString } from "libphonenumber-js";
import { APIEndpoints, GetRegex } from "@/Helpers/Constants";
import Image from "next/image";
import FPF from "./FPF";
import { GenerateOtpResp } from "./ForgotPassword";
import { OtpFlowType } from "@/contexts/AppContext/AppContext";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";

function SignupForm() {
  type SignupFormValues = {
    firstName: string;
    lastName: string;
    email: string;
    phoneNo: string;
    password: string;
    confirmPassword: string;
    country: string;
    companyName: string;
    designation: string;
  };
  const signupForm = useForm<SignupFormValues>();
  const router = useRouter();
  const { register, handleSubmit, formState } = signupForm;
  const { errors } = formState;
  const { CallAPIEndpoint } = useContext(ApiContext);

  const [phone, setPhone] = useState<{
    num: string;
    code: string;
    countryName: string;
    countryCode: string;
  } | null>(null);

  const [phoneError, setPhoneError] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [showOtpPopup, setShowOtpPopup] = useState(false);
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState<string[]>(["", "", "", "", "", ""]);
  const [verifiedToken, setVerifiedToken] = useState<string | null>(null);
  const [otpId, setOtpId] = useState<string | null>(null);
  const [signupFormData, setSignupFormData] = useState<SignupFormValues | null>(
    null,
  );

  async function HandleSignupFormSubmit(data: SignupFormValues) {
    if (!phone?.num) {
      setPhoneError(true);
      return;
    }

    const genOtpResp = await GenerateOTP(data.email);
    if (genOtpResp?.otpId) {
      setShowOtpPopup(true);
      setSignupFormData(data);
    }
  }

  const handleOtpSubmit = (verifiedTokens: string) => {
    if (verifiedTokens || verifiedToken) {
      CallAPIEndpoint({
        name: APIEndpoints.signup,
        method: "POST",
        data: {
          email: signupFormData.email,
          password: signupFormData.password,
          name: signupFormData.firstName + " " + signupFormData.lastName,
          companyName: signupFormData.companyName,
          designation: signupFormData.designation,
          mobileNumber: phone.num,
          countryCode: "+" + phone.code,
          country: signupFormData.country,
          otpToken: verifiedTokens,
        },
      })
        .then((resp: { message: string }) => {
          toast.success(
            resp.message ? resp.message : "Account created successfully",
          );
          router.push("/login");
        })
        .catch(() => {
          toast.error("Error Occured while submitting the data !");
        })
        .finally(() => {
          setShowOtpPopup(false);
          setOtp(["", "", "", "", "", ""]);
          setVerifiedToken(null);
        });
    }
  };

  async function GenerateOTP(email?: string): Promise<GenerateOtpResp> {
    if (email) {
      try {
        const otpResp: GenerateOtpResp = await CallAPIEndpoint({
          name: APIEndpoints.generateOtp,
          method: "GET",
          useAuth: true,
          urlExt: `?email=${email}&type=${OtpFlowType.signup}`,
        });
        if (otpResp?.otpId) setOtpId(otpResp.otpId);
        return otpResp;
      } catch (err) {
        toast.error(
          err?.message
            ? err?.message
            : "There was some issue while generating OTP !",
        );
        return err;
      }
    }
  }

  return (
    <>
      <form
        className={LoginStyles.SignupForm}
        style={{ display: "flex", flexDirection: "column" }}
        onSubmit={handleSubmit(HandleSignupFormSubmit)}
      >
        <div className={LoginStyles.namColContainer}>
          <input
            type="text"
            placeholder="First Name"
            {...register("firstName", {
              required: { value: true, message: "*FirstName is required" },
            })}
            className={errors.firstName?.message && "InputFieldBorderRed"}
          />
          <input
            type="text"
            placeholder="Last Name"
            {...register("lastName", {
              required: { value: true, message: "*LastName is required" },
            })}
            className={errors.lastName?.message && "InputFieldBorderRed"}
          />
        </div>
        <FormFieldError
          error={
            errors.firstName?.message && errors.lastName?.message
              ? errors.firstName?.message + " And " + errors.lastName?.message
              : errors.firstName?.message || errors.lastName?.message
          }
        />
        <input
          type="text"
          placeholder="Email"
          {...register("email", {
            required: {
              value: true,
              message: "*Email is required",
            },
            pattern: {
              value: GetRegex("email"),
              message: "Invalid email format",
            },
          })}
          className={errors.email?.message && "InputFieldBorderRed"}
        />
        <FormFieldError error={errors.email?.message} />
        {/* <input type="text" placeholder="Phone no." {...register("phoneNo")} /> */}
        <div className={LoginStyles.phoneNoInput}>
          <PhoneInput
            country={"in"}
            value={phone?.num ? phone?.num : ""}
            placeholder="Phone No"
            inputProps={{
              name: "phone",
              required: true,
            }}
            onChange={(value: string, data: CountryData) => {
              setPhoneError(false);
              setPhone({
                num: value,
                countryName: data.name,
                code: data.dialCode,
                countryCode: data.countryCode,
              });
            }}
          />
        </div>
        {phoneError && (
          <FormFieldError
            error={
              phone?.num
                ? "*Enter a valid phone number"
                : "*Phone number is required"
            }
          />
        )}
        <div className={LoginStyles.loginPassInput}>
          <input
            type={showPass ? "text" : "password"}
            placeholder="Password"
            {...register("password", {
              required: { value: true, message: "*Password is required" },
            })}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            // style={
            //   errors.password?.message || loginFormSubErr
            //     ? { border: "2px solid rgb(195, 43, 43)" }
            //     : {}
            // }
          />
          <Image
            src={
              showPass
                ? "https://cdn-icons-png.flaticon.com/512/159/159604.png"
                : "https://cdn-icons-png.flaticon.com/512/10812/10812267.png"
            }
            width={20}
            height={20}
            alt="eye"
            onClick={() => setShowPass((prev) => !prev)}
          />
        </div>
        {/* <input
        type={showPass ? "text" : "password"}
        placeholder="Password"
        {...register("password", {
          required: { value: true, message: "*Password is required" },
        })}
        className={errors.password?.message && "InputFieldBorderRed"}
      /> */}
        <FormFieldError error={errors.password?.message} />
        {/* <input
        type="text"
        placeholder="Confirm Password"
        {...register("confirmPassword", {
          required: { value: true, message: "*Confirm password is required" },
        })}
        className={errors.confirmPassword?.message && "InputFieldBorderRed"}
      />
      <FormFieldError error={errors.confirmPassword?.message} /> */}
        <input
          type="text"
          placeholder="Country"
          {...register("country", {
            required: { value: true, message: "*Country is required" },
          })}
          className={errors.country?.message && "InputFieldBorderRed"}
        />
        <FormFieldError error={errors.country?.message} />
        <input
          type="text"
          placeholder="Company Name (Optional)"
          {...register("companyName", {})}
          className={errors.companyName?.message && "InputFieldBorderRed"}
        />
        <FormFieldError error={errors.companyName?.message} />
        <input
          type="text"
          placeholder="Designation (Optional)"
          {...register("designation", {})}
          className={errors.designation?.message && "InputFieldBorderRed"}
        />
        <FormFieldError error={errors.designation?.message} />
        <Button
          type="submit"
          className={LoginStyles.signupBtn}
          onClick={() => {
            const phoneNumber = parsePhoneNumberFromString(
              phone?.num || "",
              phone?.countryCode.toUpperCase() as CountryCode,
            );
            if (!phoneNumber?.isValid()) {
              setPhoneError(true);
            }
          }}
        >
          Sign up
        </Button>
      </form>
      {showOtpPopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black  bg-opacity-50">
          <div className="bg-background w-full max-w-md rounded-lg bg-white p-8 shadow-lg">
            <div className="flex justify-end">
              <button
                onClick={() => {
                  setShowOtpPopup(false);
                  setOtp(["", "", "", "", "", ""]);
                  setVerifiedToken(null);
                }}
                className="text-accent hover:text-primary"
              >
                &times;
              </button>
            </div>
            <h2 className="text-heading font-heading mb-6 text-center">
              OTP Verification
            </h2>
            <FPF
              handleOtpSubmit={handleOtpSubmit}
              otp={otp}
              setOtp={setOtp}
              stage={2}
              setVerifiedToken={setVerifiedToken}
              otpId={otpId}
              GenerateOTP={GenerateOTP}
              usEmail={signupFormData.email}
            />
          </div>
        </div>
      )}
    </>
  );
}

export default SignupForm;
