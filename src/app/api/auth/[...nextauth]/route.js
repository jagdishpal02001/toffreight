// /api/auth/[...nextauth]/route.js

import NextAuth from "next-auth";
// import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials";
import axios from "axios";
import { jwtDecode } from "jwt-decode";

const NEXT_PUBLIC_APIURL = process.env.NEXT_PUBLIC_APIURL;
console.log({NEXT_PUBLIC_APIURL});
const authOptions = {
  secret: process.env.NEXTAUTH_SECRET,
  debug: true,
  providers: [
    // GoogleProvider({
    //   clientId: process.env.GOOGLE_CLIENT_ID,
    //   clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    //   authorization: {
    //     params: {
    //       redirect_uri: process.env.NEXT_PUBLIC_GOOGLE_REDIRECT_URI,
    //     },
    //   },
    // }),
    CredentialsProvider({
      name: "Email/Password or Signup",
      // Define all fields that could be used either for login or signup.
      // When performing a signup, the client should supply name, mobileNumber,
      // otpMobileToken and otpEmailToken.
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password", placeholder: "Only for login" },
        name: { label: "Name", type: "text", placeholder: "Only for signup" },
        mobileNumber: { label: "Mobile Number", type: "text", placeholder: "Only for signup" },
        otpMobileToken: { label: "OTP Mobile Token", type: "hidden", placeholder: "Only for signup" },
        otpEmailToken: { label: "OTP Email Token", type: "hidden", placeholder: "Only for signup" },
        otpId: { label: "OTP ID", type: "hidden", placeholder: "Only for login" },
        otp : { label: "OTP", type: "hidden", placeholder: "Only for login" },
      },
      async authorize(credentials) {
        try {
          let response;
          // If an OTP email token is provided, assume this is a signup request
          if (credentials.otpEmailToken) {
            response = await axios.post(
              `${NEXT_PUBLIC_APIURL}/auth/signup`,
              {
                email: credentials.email,
                name: credentials.name,
                mobileNumber: credentials.mobileNumber,
                otpMobileToken: credentials.otpMobileToken,
                otpEmailToken: credentials.otpEmailToken,
              }
            );
          } else {
            // Otherwise, assume this is a login request
            const reqBody =  {
              otp: credentials.otp,
              type:"otp",
              otpId:credentials.otpId,
            };
            if(credentials.email){
              reqBody.email = credentials.email;
            }
            if(credentials.mobileNumber){
              reqBody.mobileNumber = credentials.mobileNumber;
            }
            console.log('here')
            console.log({reqBody});
            
            response = await axios.post(
              `${NEXT_PUBLIC_APIURL}/auth/login`,
              reqBody
            );
            console.log('hmm')
            console.log({response});  
          }

          if (response.data?.accessToken) {
            // Return the tokens so they become part of the JWT payload
            return {
              accessToken: response.data.accessToken,
              refreshToken: response.data.refreshToken,
            };
          }
          return null;
        } catch (error) {
          console.log(error);
          throw new Error(
            error.response?.data?.message || "An error occurred during authentication"
          );
        }
      },
    }),
  ],
  callbacks: {
    async signIn({ user, account }) {
      if (account.provider === "google") {
        try {
          const response = await axios.post(
            `${NEXT_PUBLIC_APIURL}/auth/google`,
            {
              token: account?.id_token,
            }
          );

          if (response.data?.accessToken) {
            user.accessToken = response.data.accessToken;
            user.refreshToken = response.data.refreshToken;
          }
          return true;
        } catch (error) {
          console.error("Error in Google signIn callback:", error);
          return false;
        }
      }
      return true;
    },
    async jwt({ token, user }) {
      // When a user object is returned (after login/signup) update the token
      if (user) {
        token.accessToken = user.accessToken;
        token.refreshToken = user.refreshToken;

        // Decode the JWT accessToken to extract the expiration time and role
        const decodedAccessToken = jwtDecode(user.accessToken);
        token.role = decodedAccessToken.role;
        token.accessTokenExpires = decodedAccessToken.exp * 1000; // Convert seconds to milliseconds
        return token;
      }

      // If the current access token is still valid, return it as-is.
      if (Date.now() < token.accessTokenExpires) {
        return token;
      }

      // Otherwise, refresh the access token.
      return await refreshAccessToken(token);
    },
    async session({ session, token }) {
      // Attach the access token and role to the session user object.
      session.user.accessToken = token.accessToken;
      session.user.error = token.error;
      session.user.role = token.role;
      return session;
    },
    async redirect({ url, baseUrl }) {
      if (url.startsWith("/")) return `${baseUrl}${url}`;
      return `${baseUrl}/dashboard`;
    },
  },
};

async function refreshAccessToken(token) {
  try {
    // Use the refreshToken to get a new accessToken
    const response = await axios.post(
      `${NEXT_PUBLIC_APIURL}/auth/token`,
      {
        refreshToken: token.refreshToken,
      }
    );

    if (response.data?.accessToken) {
      const decodedAccessToken = jwtDecode(response.data.accessToken);
      return {
        ...token,
        accessToken: response.data.accessToken,
        accessTokenExpires: decodedAccessToken.exp * 1000,
        refreshToken: response.data.refreshToken ?? token.refreshToken,
      };
    } else {
      return {
        ...token,
        error: "RefreshAccessTokenError",
      };
    }
  } catch (error) {
    console.error("Error refreshing access token:", error);
    return {
      ...token,
      error: "RefreshAccessTokenError",
    };
  }
}

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
