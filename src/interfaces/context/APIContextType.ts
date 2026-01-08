import { Method } from "axios";
import { AxiosProgressEvent } from "axios";

export type APIEndpointConfig = {
  name: string;
  useAuth?: boolean;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  data?: any;
  method: Method;
  urlExt?: string;
  onUploadProgress?: (progressEvent: AxiosProgressEvent) => void;
};
