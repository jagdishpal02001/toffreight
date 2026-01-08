import { useRouter } from "next/navigation";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import Button from "@mui/material/Button";

const BackButton = () => {
  const router = useRouter();

  const handleBack = () => {
    router.back();
  };

  return (
    <Button
      startIcon={<ArrowBackIcon />}
      onClick={handleBack}
      sx={{
        color: "white",
        backgroundColor: "#000",
        textTransform: "none",
        fontSize: "16px",
        mr: 2,
        borderRadius:"10px",
        transition: "background-color 0.3s ease, color 0.3s ease",
        "&:hover": {
          backgroundColor: "#2d2e2c",
          color: "white",
        },
      }}
    >
      
    </Button>
  );
};

export default BackButton;
