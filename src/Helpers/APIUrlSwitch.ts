import { APIURL } from "../../EnvironmentConstants";
import { APIEndpoints } from "./Constants";

export function GetAPIUrl(name: string) {
  switch (name) {
    case APIEndpoints.login:
      return {
        url: `${APIURL}/auth/login`,
      };
    case APIEndpoints.getToken:
      return {
        url: `${APIURL}/auth/token`,
      };
    case APIEndpoints.signup:
      return {
        url: `${APIURL}/auth/signup`,
      };
    case APIEndpoints.contactUs:
      return {
        url: `${APIURL}/user/query`,
      };
    case APIEndpoints.resetPassword:
      return {
        url: `${APIURL}/auth/password`,
      };
    case APIEndpoints.generateOtp:
      return {
        url: `${APIURL}/auth/otp`,
      };
    case APIEndpoints.getDocuments:
      return {
        url: `${APIURL}/user/documents`,
      };
    case APIEndpoints.postDocuments:
      return {
        url: `${APIURL}/user/document`,
        headers: {},
      };
    case APIEndpoints.getUserDetails:
      return {
        url: `${APIURL}/user/me`,
        headers: {},
      };
    case APIEndpoints.createNewOrder:
      return {
        url: `${APIURL}/orders`,
        headers: {},
      };
    case APIEndpoints.getAllAdminOrders:
      return {
        url: `${APIURL}/orders/all`,
        headers: {},
      };
    case APIEndpoints.getOneOrder:
      return {
        url: `${APIURL}/orders`,
        headers: {},
      };
    case APIEndpoints.updateOrder:
      return {
        url: `${APIURL}/orders`,
        headers: {},
      };
    case APIEndpoints.getAllUsers:
      return {
        url: `${APIURL}/user/all`,
        headers: {},
      };
    case APIEndpoints.getSingleUser:
      return {
        url: `${APIURL}/user/details`,
        headers: {},
      };
    case APIEndpoints.getAdminReport:
      return {
        url: `${APIURL}/admin/report`,
        headers: {},
      };
    case APIEndpoints.getAllUserQurey:
      return {
        url: `${APIURL}/user/query`,
        headers: {},
      };
    case APIEndpoints.updateUserQuery:
      return {
        url: `${APIURL}/user/query`,
        headers: {},
      };
    case APIEndpoints.requestDocument:
      return {
        url: `${APIURL}/user/document`,
        headers: {},
      };
    default:
      return { url: "" };
  }
}
