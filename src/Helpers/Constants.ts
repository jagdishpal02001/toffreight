export enum APIEndpoints {
  login = "login",
  getToken = "getToken",
  getDocuments = "getDocuments",
  postDocuments = "postDocuments",
  getUserDetails = "getUserDetails",
  createNewOrder = "createNewOrder",
  generateOtp = "generateOtp",
  resetPassword = "resetPassword",
  signup = "signup",
  getAllAdminOrders = "getAllAdminOrders",
  getOneOrder = "getOneOrder",
  updateOrder = "updateOrder",
  getAllUsers = "getAllUsers",
  getSingleUser = "getSingleUser",
  getAdminReport = "getAdminReport",
  getAllUserQurey = "getAllUserQurey",
  updateUserQuery = "updateUserQuery",
  contactUs = "contactUs",
  requestDocument = "requestDocument",
}

export enum PageRoutes {
  login = "/login",
  signup = "/signup",
  services = "/services",
  contactUs = "/contact-us",
  allOrders = "/all-orders",
}

// 'pending', 'approve', 'document_pending', 'ready', 'completed'

export enum UserRoles {
  admin = "admin",
  superAdmin = "super_admin",
  user = "user",
}

export enum OrderStatus {
  pending = "pending",
  approve = "approve",
  document_pending = "document_pending",
  ready = "ready",
  completed = "completed",
  cancel = "cancel",
}

export function GetRegex(name: string) {
  switch (name) {
    case name:
      return new RegExp("^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+.[a-zA-Z]{2,}$");
    default:
      return new RegExp("");
  }
}

export function getCookie(name: string, cookie: string): string | null {
  // Split the `document.cookie` string into individual cookies
  const cookies = cookie.split(";");

  // Iterate through the cookies to find the one with the specified name
  for (const cookie of cookies) {
    // Trim any leading or trailing whitespace
    const [cookieName, cookieValue] = cookie.trim().split("=");

    // Check if the cookie name matches the requested name
    if (cookieName === name) {
      // Return the cookie value
      return decodeURIComponent(cookieValue);
    }
  }

  // Return null if the cookie is not found
  return null;
}

export function removeCookie(
  name: string,
  path: string = "/",
  domain?: string,
): void {
  // Ensure the name is not empty
  if (!name) {
    return;
  }

  // Set the cookie with an expired expiration date
  let cookieString = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=${path}`;

  // Optionally add the domain
  if (domain) {
    cookieString += `; domain=${domain}`;
  }

  // Set the cookie
  document.cookie = cookieString;
}
