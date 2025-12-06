import { Typography } from "@/components";
import { useServiceContext } from "../contexts/services.context";
import { NoServicesData } from "./no-data";
import { AddService } from "./add-service";
import { BiTrash } from "react-icons/bi";
import { EditService } from "./edit-service";

export function ServicesList() {
  const { services, deleteService } = useServiceContext();

  if (services.length === 0) return <NoServicesData />;

  return (
    <div className="space-y-6">
      <div className="flex flex-row gap-2 justify-between">
        <Typography as="div" variant="heading5">
          Services List
        </Typography>
        <div>
          <AddService />
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {services.map((item, index) => {
          const isLastRowStart =
            Math.floor(index / 3) === Math.floor((services.length - 1) / 3);

          const itemsInLastRow = services.length % 3 || 3;

          let extraClass = "";

          if (isLastRowStart && index >= services.length - itemsInLastRow) {
            if (itemsInLastRow === 1) {
              extraClass = "md:col-start-2";
            }
          }

          return (
            <div
              key={item._id}
              className={`border border-gray-400 px-4 py-5 rounded-xl space-y-6 h-60 w-full ${extraClass}`}
            >
              <div className="border-b border-b-black border-dotted w-full pb-2 flex justify-between items-center">
                <div>
                  <strong>{item.type.toUpperCase()} Service</strong>
                </div>

                <div className="flex justify-end space-x-3">
                  <EditService data={item} />
                  <div>
                    <BiTrash
                      className="w-6 h-6 text-black cursor-pointer"
                      onClick={() => deleteService(item._id)}
                    />
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                {/* hard disk */}
                <div className="flex justify-between space-x-2 items-center">
                  <Typography
                    variant="body-primary"
                    color="black"
                    as="div"
                    className="text-gray-500"
                  >
                    Hard Disk
                  </Typography>
                  <Typography variant="body-primary" color="black" as="div">
                    {item.hard_disk} GB
                  </Typography>
                </div>

                {item.type === "hosting" && (
                  <div className="space-y-4">
                    {/* Email Accounts */}
                    <div className="flex justify-between space-x-2 items-center">
                      <Typography
                        variant="body-primary"
                        color="black"
                        as="div"
                        className="text-gray-500"
                      >
                        Email Accounts
                      </Typography>
                      <Typography variant="body-primary" color="black" as="div">
                        {item.email}
                      </Typography>
                    </div>

                    {/* addon_domain */}
                    <div className="flex justify-between space-x-2 items-center">
                      <Typography
                        variant="body-primary"
                        color="black"
                        as="div"
                        className="text-gray-500"
                      >
                        Addon Domains
                      </Typography>
                      <Typography variant="body-primary" color="black" as="div">
                        {item.addon_domain}
                      </Typography>
                    </div>
                  </div>
                )}

                {item.type === "vps" && (
                  <div className="space-y-4">
                    {/* ram */}
                    <div className="flex justify-between space-x-2 items-center">
                      <Typography
                        variant="body-primary"
                        color="black"
                        as="div"
                        className="text-gray-500"
                      >
                        RAM
                      </Typography>
                      <Typography variant="body-primary" color="black" as="div">
                        {item.ram} GB
                      </Typography>
                    </div>

                    {/* CPU Cores */}
                    <div className="flex justify-between space-x-2 items-center">
                      <Typography
                        variant="body-primary"
                        color="black"
                        as="div"
                        className="text-gray-500"
                      >
                        CPU Cores
                      </Typography>
                      <Typography variant="body-primary" color="black" as="div">
                        {item.cpu_count}
                      </Typography>
                    </div>
                  </div>
                )}
                {/* band width */}
                <div className="flex justify-between space-x-2 items-center">
                  <Typography
                    variant="body-primary"
                    color="black"
                    as="div"
                    className="text-gray-500"
                  >
                    Bandwidth
                  </Typography>
                  <Typography variant="body-primary" color="black" as="div">
                    {item.band_width} GB
                  </Typography>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
