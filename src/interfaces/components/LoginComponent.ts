export enum LoginCompVariant {
  Login = 1,
  Signup = 2,
}

export type LoginResponse = {
  status?: string;
  message?: string;
  // Add other expected fields here if needed
  accessToken: string;
  refreshToken: string;
};
