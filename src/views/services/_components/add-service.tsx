import { Button, Dialog } from "@/components";
import { PiPlus } from "react-icons/pi";
import { ServiceDialogAction } from "../actions/service-dialog.action";
import { ServiceForm } from "./service-form";

export function AddService() {
  const { handleShowDialog, open } = ServiceDialogAction();
  return (
    <div>
      <Button
        variant="default"
        rightIcon={<PiPlus />}
        onClick={() => handleShowDialog()}
      >
        Add New Service
      </Button>

      {open && (
        <Dialog open={open} onClose={handleShowDialog}>
          <Dialog.Header title="Add New Service" onClose={handleShowDialog} />
          <Dialog.Body>
            <ServiceForm onClose={handleShowDialog} />
          </Dialog.Body>
        </Dialog>
      )}
    </div>
  );
}
