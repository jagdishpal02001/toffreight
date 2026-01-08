import DashboardIcon from "@mui/icons-material/Dashboard";
import PersonIcon from "@mui/icons-material/Person";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import DescriptionIcon from "@mui/icons-material/Description";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import SearchIcon from "@mui/icons-material/Search";
import PeopleIcon from "@mui/icons-material/People";
import LogoutIcon from "@mui/icons-material/Logout";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import QueryStatsIcon from "@mui/icons-material/QueryStats";
import { handleSignOut } from "../HelperComponents/Logout";
import TaskAltIcon from "@mui/icons-material/TaskAlt";

export const menuGroups = [
  {
    name: "MENU",
    menuItems: [
      {
        icon: <SearchIcon fontSize="small" />,
        label: "Search",
        route: "/search",
        key: "search",
        access: ["admin", "super_admin", "user"],
      },
      {
        icon: <LocalShippingIcon fontSize="small" />,
        label: "Pending Orders",
        route: "/all-orders",
        key: "all-orders",
        access: ["admin", "super_admin"],
      },
      {
        icon: <LocalShippingIcon fontSize="small" />,
        label: "Pending Orders",
        route: "/orders",
        key: "My Orders",
        access: ["user"],
      },
      {
        icon: <DashboardIcon fontSize="small" />,
        label: "Dashboard",
        route: "/dashboard",
        // children: [{ label: "eCommerce", route: "/" }],
        key: "dashboard",
        access: ["admin", "super_admin"],
      },
      {
        icon: <PeopleIcon fontSize="small" />,
        label: "All Users",
        route: "/users",
        key: "all-users",
        access: ["admin", "super_admin"],
      },
      {
        icon: <TaskAltIcon fontSize="small" />,
        label: "Completed Orders",
        route: "/completed-orders",
        key: "completed-orders",
        access: ["admin", "super_admin", "user"],
      },
      {
        icon: <QueryStatsIcon fontSize="small" />,
        label: "All Queries",
        route: "/user-query",
        key: "user-query",
        access: ["admin", "super_admin"],
      },
      {
        icon: <PersonIcon fontSize="small" />,
        label: "My Profile",
        route: "/profile",
        key: "profile",
        access: ["admin", "super_admin", "user"],
      },
      {
        icon: <DescriptionIcon fontSize="small" />,
        label: "My Documents",
        route: "/documents",
        key: "documents",
        access: ["user"],
      },
      {
        icon: <AttachMoneyIcon fontSize="small" />,
        label: "Payments",
        route: "/payments",
        key: "payments",
        access: ["admin", "super_admin", "user"],
      },
      {
        icon: <CalendarTodayIcon fontSize="small" />,
        label: "Calendar",
        route: "/calendar",
        key: "calendar",
        access: ["user"],
      },
      {
        icon: <LogoutIcon fontSize="small" />,
        label: "Logout",
        route: "/logout",
        key: "logout",
        access: ["user", "admin", "super_admin"],
        onClick: handleSignOut,
      },
    ],
  },
];
