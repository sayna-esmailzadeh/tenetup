import { useState } from "react";

export function ServiceDialogAction() {
  const [open, setOpen] = useState<boolean>(false);
  const handleShowDialog = () => {
    setOpen(!open);
  };
  return {
    open,
    handleShowDialog,
  };
}
