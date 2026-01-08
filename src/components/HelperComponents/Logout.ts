import axios from "axios";
import { signOut } from "next-auth/react";

export const handleSignOut = async () => {
    await axios.get("/api/auth/logout");
    await signOut({ callbackUrl: "/login", redirect: true });
  };