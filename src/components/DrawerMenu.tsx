"use client";
import { useContext, useState } from "react";
import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import Button from "@mui/material/Button";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import { useRouter } from "next/navigation";
import UserContext from "@/contexts/UserContext/UserContext";
import { handleSignOut } from "../components/HelperComponents/Logout";
import styles from "../styles/drawerMenu.module.css";

export default function TemporaryDrawer() {
  const [open, setOpen] = useState(false);
  const { user } = useContext(UserContext);

  const toggleDrawer = (newOpen: boolean) => () => {
    setOpen(newOpen);
  };

  const router = useRouter();

  const DrawerList = (
    <Box sx={{ width: 250 }} role="presentation" onClick={toggleDrawer(false)}>
      <List className={styles.drawerMenuList}>
        <ListItem disablePadding>
          <ListItemButton onClick={() => router?.push("/login")}>
            {/* <ListItemIcon> <InboxIcon /></ListItemIcon> */}
            <ListItemText primary={user?.email ? "Dashboard" : "Login"} />
          </ListItemButton>
        </ListItem>
        {user?.email && (
          <ListItem disablePadding>
            <ListItemButton onClick={() => handleSignOut()}>
              {/* <ListItemIcon>
              <InboxIcon />
            </ListItemIcon> */}
              <ListItemText primary={"Logout"} />
            </ListItemButton>
          </ListItem>
        )}
        {/* <Divider /> */}
        <ListItem disablePadding>
          <ListItemButton onClick={() => router?.push("/services")}>
            {/* <ListItemIcon>
              <InboxIcon />
            </ListItemIcon> */}
            <ListItemText primary={"Services"} />
          </ListItemButton>
        </ListItem>
        <ListItem disablePadding>
          <ListItemButton onClick={() => router?.push("/contact-us")}>
            {/* <ListItemIcon>
              <InboxIcon />
            </ListItemIcon> */}
            <ListItemText primary={"Contact Us"} />
          </ListItemButton>
        </ListItem>
      </List>
    </Box>
  );

  return (
    <div>
      {/* <img src="/avatar.png" /> */}
      <Button onClick={toggleDrawer(true)}>
        <img src="/HamburgerIcon.svg" />
      </Button>
      <Drawer open={open} onClose={toggleDrawer(false)} anchor="right">
        {DrawerList}
      </Drawer>
    </div>
  );
}
