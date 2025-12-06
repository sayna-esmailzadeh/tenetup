import { Dialog } from "@/components";
import { ServiceDialogAction } from "../actions/service-dialog.action";
import { ServiceForm } from "./service-form";
import { BiPencil } from "react-icons/bi";
import { ServiceType } from "@/components/validation/services.schema";

export function EditService({ data }: { data?: ServiceType }) {
  const { handleShowDialog, open } = ServiceDialogAction();
  return (
    <div>
      <div>
        <BiPencil
          className="w-6 h-6 text-black cursor-pointer"
          onClick={() => handleShowDialog()}
        />
      </div>

      {open && (
        <Dialog open={open} onClose={handleShowDialog}>
          <Dialog.Header title="Edit Service" onClose={handleShowDialog} />
          <Dialog.Body>
            <ServiceForm onClose={handleShowDialog} data={data} />
          </Dialog.Body>
        </Dialog>
      )}
    </div>
  );
}
