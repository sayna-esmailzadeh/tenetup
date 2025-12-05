import { BiInfoCircle } from "react-icons/bi";
import { AddServiceBtn } from "./add-service-btn";

export function NoServicesData() {
  return (
    <div className="flex items-center justify-center min-h-[50vh]">
      <div className="space-y-3 text-center">
        <div className="w-full text-center flex justify-center mb-6">
          <BiInfoCircle className="w-12 h-12" />
        </div>
        <p>You haven’t created any services yet.</p>
        <p>Add a new service to get started</p>
        <div>
          <AddServiceBtn />
        </div>
      </div>
    </div>
  );
}
