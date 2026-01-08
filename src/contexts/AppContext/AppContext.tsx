"use client";
import { createContext } from "react";

export enum OTPFlowState {
  success = "success",
  failed = "failed",
  inProgress = "inProgress",
}

export enum OtpFlowType {
  resetPassword = "resetPassword",
  signup = "signup",
}

export type OtpState = {
  renderOtpPopup: boolean;
  otpFlowName: OtpFlowType | null;
  otpEmail: string | null;
  currentOtpFlowState: OTPFlowState | null;
};

export interface IsLoadingRequired {
  requestedDocuments: boolean;
  uploadedByAdmin: boolean;
  createdNewOrder: boolean;
}
interface AppContextType {
  screenDimension: {
    width: number;
    height: number;
  };
  otpState: OtpState;
  setOtpState: React.Dispatch<React.SetStateAction<OtpState>>;
  InitiateOtpFlow(journeyName: string, email: string): Promise<void>;
  isLoadingRequired: IsLoadingRequired;
  setIsLoadingRequired: React.Dispatch<React.SetStateAction<IsLoadingRequired>>;
}

const AppContext = createContext<AppContextType>({
  screenDimension: { width: 550, height: 500 },
  InitiateOtpFlow: (journeyName: string, email: string) => {
    console.error(journeyName, email);
    return Promise.reject();
  },
  otpState: {
    renderOtpPopup: false,
    otpFlowName: null,
    otpEmail: null,
    currentOtpFlowState: null,
  },
  setOtpState: () => {
    return null;
  },
  isLoadingRequired: {
    requestedDocuments: false,
    uploadedByAdmin: false,
    createdNewOrder: false,
  },
  setIsLoadingRequired: () => {},
});

export default AppContext;
