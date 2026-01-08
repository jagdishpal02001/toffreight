import { NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";
import axios from "axios";

export async function GET(request) {
  try {
    const token = await getToken({ req: request });
    if (!token || !token.refreshToken) {
      return NextResponse.json({ message: "No refresh token found" });
    }
    const refreshToken = token.refreshToken;
    try {
      await axios.post(`${process.env.NEXT_PUBLIC_APIURL}/auth/logout`, {
        refreshToken,
      });
    } catch (e) {
      console.log(e);
      return NextResponse.json({ message: "Error revoking refresh token" });
    }

    // Return a success response
    return NextResponse.json({ message: "Sign out successful" });
  } catch (e) {
    console.log(e);
    return NextResponse.json({ message: "An unexpected error occurred" });
  }
}
