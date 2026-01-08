import React, { ReactNode } from "react";
import ApiContext from "./ApiContext";
import axios, { AxiosRequestConfig, AxiosResponse } from "axios";
import { GetAPIUrl } from "@/Helpers/APIUrlSwitch";
import { APIEndpointConfig } from "@/interfaces/context/APIContextType";
import { useSession } from "next-auth/react";

interface RefreshResponse {
  accessToken: string;
}

function ApiProvider({ children }: { children: ReactNode }) {
  const { data: session } = useSession();
  const UserAccToken = { ...session?.user } as {
    accessToken: string | null;
  };

  let isRefreshing = false;
  let refreshSubscribers: Array<(token: string) => void> = [];

  // Helper functions to handle refresh subscribers
  function onTokenRefreshed(newToken: string) {
    refreshSubscribers.forEach((callback) => callback(newToken));
    refreshSubscribers = [];
  }

  function addRefreshSubscriber(callback: (token: string) => void) {
    refreshSubscribers.push(callback);
  }

  axios.interceptors.response.use(
    (response: AxiosResponse) => response, // Pass through successful responses
    async (error) => {
      const originalRequest: AxiosRequestConfig & { _retry?: boolean } =
        error.config;

      if (
        error.response &&
        error.response.status === 401 &&
        !originalRequest._retry
      ) {
        if (isRefreshing) {
          return new Promise((resolve) => {
            addRefreshSubscriber((newToken: string) => {
              originalRequest.headers = {
                ...originalRequest.headers,
                Authorization: `Bearer ${newToken}`,
              };
              resolve(axios(originalRequest));
            });
          });
        }

        originalRequest._retry = true;
        isRefreshing = true;

        try {
          const refreshToken = localStorage.getItem("refreshToken");
          if (!refreshToken) {
            throw new Error("No refresh token available");
          }

          const response = await axios.post<RefreshResponse>(
            "https://your-api-url.com/token/refresh",
            {
              refreshToken,
            },
          );

          const newToken = response.data.accessToken;
          localStorage.setItem("accessToken", newToken);

          axios.defaults.headers.common["Authorization"] = `Bearer ${newToken}`;
          originalRequest.headers = {
            ...originalRequest.headers,
            Authorization: `Bearer ${newToken}`,
          };

          onTokenRefreshed(newToken);

          return axios(originalRequest);
        } catch (refreshError) {
          console.error("Token refresh failed:", refreshError);
          return Promise.reject(refreshError);
        } finally {
          isRefreshing = false;
        }
      }

      return Promise.reject(error);
    },
  );

  function CallAPIEndpoint(config: APIEndpointConfig): Promise<unknown> {
    const APIDetails = GetAPIUrl(config.name);
    return axios({
      url: config?.urlExt ? APIDetails.url + config.urlExt : APIDetails.url,
      method: config.method,
      data: config.data,
      headers: {
        Authorization: config.useAuth
          ? "Bearer " + UserAccToken?.accessToken
          : "",
      },
      onUploadProgress: config?.onUploadProgress,
    })
      .then((resp) => resp.data)
      .catch((err) =>
        Promise.reject({
          status: err?.response?.status,
          message: err?.response?.data?.message,
        }),
      );
  }

  return (
    <ApiContext.Provider value={{ CallAPIEndpoint }}>
      {children}
    </ApiContext.Provider>
  );
}

export default ApiProvider;
