"use client";
import { meApiResp } from "@/interfaces/components/UserProfile";
import React from "react";

export interface tokenType {
  accTok: string | null;
  refTok: string | null;
}

export interface userType {
  name: string;
  email: string;
  image: string;
  accessToken: string;
}

interface AppContextType {
  userToken: tokenType;
  setUserToken: React.Dispatch<React.SetStateAction<tokenType>>;
  user: meApiResp | null;
  setUser: React.Dispatch<React.SetStateAction<meApiResp | null>>;
}

const AppContext = React.createContext<AppContextType>({
  userToken: {
    accTok: null,
    refTok: null,
  },
  setUserToken: () => {
    return null;
  },
  user: null,
  setUser: () => {
    return null;
  },
});

export default AppContext;
