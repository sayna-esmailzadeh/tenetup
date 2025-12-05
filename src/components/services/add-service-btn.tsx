import { PiPlus } from "react-icons/pi";
import { Button } from "../ui";
import { useServiceDialogAction } from "@/actions/services/service-dialog.action";

export function AddServiceBtn() {
  const { handleShowDialog } = useServiceDialogAction();
  return (
    <div>
      <Button
        variant="default"
        rightIcon={<PiPlus />}
        onClick={() => handleShowDialog()}
      >
        Add New Service
      </Button>
    </div>
  );
}
