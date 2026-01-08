import React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Button,
} from "@mui/material";

interface ConfirmDialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

const ConfirmCancelDialog: React.FC<ConfirmDialogProps> = ({ open, onClose, onConfirm }) => {
  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle sx={{ fontWeight: "bold", textAlign: "center" }}>
      Cancel Order Confirmation
      </DialogTitle>
      <DialogContent sx={{ textAlign: "center", p: 3 }}>
        <DialogContentText>
        Are you sure you want to cancel this order?
        </DialogContentText>
       
      </DialogContent>
      <DialogActions sx={{ justifyContent: "center", pb: 2 }}>
        <Button onClick={onConfirm} variant="outlined"  sx={{backgroundColor:'white',color:'black',borderColor:'black'}}>
        Yes, Cancel Order
        </Button>
        <Button onClick={onClose} variant="contained" sx={{backgroundColor:'black',color:'white',borderColor:'black'}} >
        No, Keep Order
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ConfirmCancelDialog;
