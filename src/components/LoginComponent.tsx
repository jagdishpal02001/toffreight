"use client";
import React, { useState, useEffect } from "react";
import LoginStyles from "../styles/loginComponent.module.css";
import Link from "next/link";
import { Alert, Button, IconButton } from "@mui/material";
import Image from "next/image";
import { LoginCompVariant } from "@/interfaces/components/LoginComponent";
import { getCookie, GetRegex, removeCookie } from "@/Helpers/Constants";
import { useForm } from "react-hook-form";
import FormFieldError from "./HelperComponents/FormFieldError";
import SignupForm from "./HelperComponents/SignupForm";
import { signIn } from "next-auth/react";
import { useSearchParams } from "next/navigation";
import ForgotPassword from "./HelperComponents/ForgotPassword";
import { useRouter } from "next/navigation";

function LoginComponent({
  variant = LoginCompVariant.Login,
}: {
  variant?: LoginCompVariant;
}) {
  enum loginWay {
    phone = "1",
    email = "2",
  }
  type LoginFormValues = {
    email: string;
    password: string;
  };
  const router = useRouter();
  const [showForgotPassPopup, setShowForgotPassPopup] = useState(false);

  // State for login method and form errors
  const [loginWaySelected, setLoginWaySelected] = useState<loginWay>(
    loginWay.email,
  );
  const [showPass, setShowPass] = useState(false);
  const [loginFormSubErr, setLoginFormSubErr] = useState<string | null>(null);

  // State to store if the query parameter is present
  // const [isMobileApp, setIsMobileApp] = useState<boolean>(false);

  // Using Next.js hook to get query params
  const searchParams = useSearchParams();

  useEffect(() => {
    if (searchParams) {
      // Check if the URL contains ?isMobileApp=1
      // setIsMobileApp(searchParams.get("isMobileApp") == "1");
      console.log("mobile app");
      setLoginWaySelected(loginWay.email);
    }
  }, [searchParams]);

  const loginForm = useForm<LoginFormValues>();
  const { register, handleSubmit, formState } = loginForm;
  const { errors } = formState;

  function HandleLoginForm(data: LoginFormValues) {
    setLoginFormSubErr(null);
    // Use NextAuth signIn for credentials login
    signIn("credentials", {
      email: data.email,
      password: data.password,
      redirect: false,
    })
      .then((response) => {
        if (response?.error) {
          // Set the error message returned from the backend
          setLoginFormSubErr(response.error);
        } else {
          const redirectionCookie = getCookie("redirect-url", document?.cookie);
          if (redirectionCookie) {
            removeCookie("redirect-url");
            router.push(redirectionCookie);
          } else router.push("/dashboard");
        }
      })
      .catch((err) => {
        console.log(err);
      });
  }

  return (
    <div className={LoginStyles.loginCompContainer}>
      <div className={LoginStyles.loginCompBody}>
        <h2 className="fw-bold">
          {variant === LoginCompVariant.Login ? "Welcome!" : "Sign up!"}
        </h2>
        <h6>
          {`Enter your ${
            variant === LoginCompVariant.Login ? "signin " : ""
          }details to continue`}
        </h6>
        {variant === LoginCompVariant.Login ? (
          <>
            <div className={LoginStyles.loginCompOptions}>
              {/* <button
                className={
                  loginWaySelected === loginWay.email
                    ? LoginStyles.highlightedBtn
                    : ""
                }
                onClick={() => setLoginWaySelected(loginWay.email)}
              >
                Signin via Email
              </button> */}
              {/* <button
                className={
                  loginWaySelected === loginWay.email
                    ? ""
                    : LoginStyles.highlightedBtn
                }
                onClick={() => setLoginWaySelected(loginWay.phone)}
              >
                Signin via Phone
              </button> */}
            </div>
            <form
              className={LoginStyles.loginCompForm}
              onSubmit={handleSubmit(HandleLoginForm)}
              noValidate
            >
              <input
                className={LoginStyles.loginEmailInput}
                type="text"
                placeholder={
                  loginWaySelected === loginWay.email ? "Email" : "Phone"
                }
                {...register("email", {
                  required: {
                    value: true,
                    message: "*Email/Phone is required",
                  },
                  pattern: {
                    value: GetRegex("email"),
                    message: "Invalid Email Format",
                  },
                })}
                style={
                  errors.email?.message || loginFormSubErr
                    ? { border: "2px solid rgb(195, 43, 43)" }
                    : {}
                }
              />
              <FormFieldError error={errors.email?.message} />
              <div className={LoginStyles.loginPassInput}>
                <input
                  type={showPass ? "text" : "password"}
                  placeholder="Password"
                  {...register("password", {
                    required: { value: true, message: "*Password is required" },
                  })}
                  style={
                    errors.password?.message || loginFormSubErr
                      ? { border: "2px solid rgb(195, 43, 43)" }
                      : {}
                  }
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
              <FormFieldError error={errors.password?.message} />
              <Button
                className={LoginStyles.loginBtn}
                type="submit"
                onClick={() => handleSubmit(HandleLoginForm)}
              >
                Login
              </Button>
              {loginFormSubErr && (
                <Alert
                  style={{ margin: "20px 10px 0px 10px" }}
                  variant="outlined"
                  severity="error"
                  action={
                    <IconButton
                      aria-label="close"
                      color="inherit"
                      size="small"
                      onClick={() => setLoginFormSubErr(null)}
                    >
                      <Image
                        src="https://cdn-icons-png.flaticon.com/512/1828/1828666.png"
                        width={20}
                        height={20}
                        alt="cross"
                      />
                    </IconButton>
                  }
                >
                  {loginFormSubErr}
                </Alert>
              )}
            </form>
          </>
        ) : (
          <SignupForm />
        )}
        {variant === LoginCompVariant.Login && (
          <div className="m-2.5 grid place-items-end">
            <button
              onClick={() => {
                setShowForgotPassPopup((prev) => !prev);
              }}
            >
              Forgot Password ?
            </button>
          </div>
        )}
        {showForgotPassPopup && (
          <ForgotPassword
            setIsPopupVisible={setShowForgotPassPopup}
            isPopupVisible={showForgotPassPopup}
          />
        )}
        {/* {variant === LoginCompVariant.Login && !isMobileApp && (
          <div className={LoginStyles.loginSSO}>
            <p>or continue with Google</p>
            <Button
              variant="contained"
              onClick={() => {
                signIn("google");
              }}
            >
              <Image
                src={"/GoogleIcon.svg"}
                width={25}
                height={25}
                alt="googleIcon"
                style={{ marginRight: "8px" }}
              />
              <span>Google</span>
            </Button>
          </div>
        )} */}
        <div className={LoginStyles.loginSignupSwitch}>
          {variant === LoginCompVariant.Login ? (
            <>
              <p>Don&apos;t have an account?</p>
              <Link href="/signup">Create Account</Link>
            </>
          ) : (
            <>
              <p>Have an account?</p>
              <Link href="/login">Login</Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default LoginComponent;
