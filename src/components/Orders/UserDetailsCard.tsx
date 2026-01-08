import React from "react";
import { Avatar, Paper, Typography } from "@mui/material";
import { motion ,MotionProps} from "framer-motion";

interface User {
  name: string;
  email: string;
  mobileNumber: string;
  profilePicture: string;
}

interface UserDetailsCardProps {
  user: User;
  fadeInUp: MotionProps;
}

const UserDetailsCard: React.FC<UserDetailsCardProps> = ({ user, fadeInUp }) => {
  return (
    <motion.div {...fadeInUp}>
      <Paper
        elevation={3}
        sx={{
          p: 4,
          textAlign: "center",
          borderRadius: 2,
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Avatar
          src={user.profilePicture}
          alt={user.name}
          sx={{ width: 150, height: 150, mb: 2 }}
        />
        <Typography variant="h5" fontWeight={600}>
          {user.name}
        </Typography>
        <Typography variant="body1" color="text.secondary">
          {user.email}
        </Typography>
        <Typography variant="body1" color="text.secondary">
          {user.mobileNumber}
        </Typography>
      </Paper>
    </motion.div>
  );
};

export default UserDetailsCard;
