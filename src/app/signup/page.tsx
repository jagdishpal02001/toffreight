import React from "react";
import LoginComponent from "@/components/LoginComponent";
import { LoginCompVariant } from "@/interfaces/components/LoginComponent";

function signup() {
  return <LoginComponent variant={LoginCompVariant.Signup} />;
}

export default signup;
