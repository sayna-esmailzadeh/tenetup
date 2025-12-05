import { useState } from "react";

export function useServiceDialogAction() {
  const [open, setOpen] = useState<boolean>(false);
  const handleShowDialog = () => {
    setOpen(!open);
  };
  return {
    open,
    handleShowDialog,
  };
}
