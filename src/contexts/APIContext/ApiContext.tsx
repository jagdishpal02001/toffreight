import { APIEndpointConfig } from "@/interfaces/context/APIContextType";
import React from "react";

interface ApiContextType {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  CallAPIEndpoint(config: APIEndpointConfig): Promise<any>;
}

const AppContext = React.createContext<ApiContextType>({
  CallAPIEndpoint: () => {
    return Promise.reject();
  },
});

export default AppContext;
