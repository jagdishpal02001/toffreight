// middleware.js
import { NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";

export async function middleware(req) {
  const token = await getToken({ req });
  const { pathname } = req.nextUrl;

  // Define paths that require or bypass authentication
  const authenticationRoutes = ["/login", "/signup"];
  const protectedRoutes = [
    "/dashboard",
    "/orders",
    "/search",
    "/profile",
    "/all-orders",
    "/documents",
    "/orders",
    "/calendar",
    "/users",
    "/user-query",
    "/completed-orders",
  ];
  const adminRoutes = ["/dashboard", "/all-orders", "/users", "/user-query"];

  const isProtectedRoute = protectedRoutes.some((route) =>
    pathname.startsWith(route),
  );
  const isAuthenticationRoute = authenticationRoutes.some((route) =>
    pathname.startsWith(route),
  );

  const isAdminRoute = adminRoutes.some((route) => pathname.startsWith(route));
  const isLoggedIn = !!token;

  if (isProtectedRoute && !isLoggedIn) {
    // Create a response object
    const response = NextResponse.redirect(new URL("/login", req.url));

    // Set the cookie
    response.cookies.set("redirect-url", req.nextUrl.pathname, {
      path: "/", // Cookie is accessible across the entire site
      maxAge: 60 * 60 * 24 * 7, // Cookie expires in 7 days
      sameSite: "strict", // Cookie is only sent in a first-party context
    });

    // Return the response with the cookie and redirect
    return response;
  }

  // Redirect to login if not authenticated and accessing a protected route
  if (isProtectedRoute && !isLoggedIn) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  // Redirect to dashboard if authenticated and accessing an auth route
  if (isAuthenticationRoute && isLoggedIn) {
    return NextResponse.redirect(new URL("/dashboard", req.url));
  } else if (isAdminRoute && token.role === "user") {
    return NextResponse.redirect(new URL("/orders", req.url));
  }

  // Continue to the requested page
  return NextResponse.next();
}

export const config = {
  matcher: ["/:path*"],
};
