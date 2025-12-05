import { useServiceContext } from "@/contexts/services.context";
import { ServiceType } from "../validation/services.schema";
import { NoServicesData } from "./no-data";

export function ServicesList() {
  const { services, deleteService } = useServiceContext();

  if (services.length === 0) return <NoServicesData />;

  return (
    <div>
      <ul className="space-y-3">
        {services.map((item: ServiceType) => (
          <li
            key={item._id}
            className="border p-3 rounded flex justify-between"
          >
            <div>
              <strong>{item.type.toUpperCase()}</strong> — HDD: {item.hard_disk}
            </div>

            <button
              onClick={() => deleteService(item._id)}
              className="text-red-500"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
