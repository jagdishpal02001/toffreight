"use client";
import React, { ReactNode, useContext, useEffect, useState } from "react";
import AppContext, { tokenType } from "./UserContext";
import { useSession } from "next-auth/react";
import { meApiResp } from "@/interfaces/components/UserProfile";
import { APIEndpoints } from "@/Helpers/Constants";
import ApiContext from "../APIContext/ApiContext";
import { handleSignOut } from "@/components/HelperComponents/Logout";

function AppProvider({ children }: { children: ReactNode }) {
  const { data: session } = useSession();
  const { CallAPIEndpoint } = useContext(ApiContext);
  const [userTok, setUserTok] = useState<tokenType>({
    accTok: null,
    refTok: null,
  });
  const [user, setUser] = useState<meApiResp | null>(null);

  useEffect(() => {
    if (session?.user)
      try {
        CallAPIEndpoint({
          method: "GET",
          name: APIEndpoints.getUserDetails,
          useAuth: true,
        }).then((resp: meApiResp) => {
          setUser(resp);
        });
      } catch {
        handleSignOut();
      }
  }, [CallAPIEndpoint, session?.user]);

  return (
    <AppContext.Provider
      value={{
        userToken: userTok,
        setUserToken: setUserTok,
        user,
        setUser,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export default AppProvider;
