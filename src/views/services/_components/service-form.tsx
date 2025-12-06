import { BiInfoCircle } from "react-icons/bi";
import { ServiceFormAction } from "../actions/service-form.action";
import { Button, Dialog, Input, SelectBox, Typography } from "@/components";
import { Controller } from "react-hook-form";
import { ServiceType } from "@/components/validation/services.schema";

export function ServiceForm({
  data,
  onClose,
}: {
  data?: ServiceType;
  onClose: () => void;
}) {
  const {
    isShowAlarm,
    types,
    hosting,
    selectedType,
    isDisable,
    control,
    formState: { errors },
    watch,
    register,
    handleSubmit,
    onSubmit,
  } = ServiceFormAction(onClose, data);

  console.log(errors);
  return (
    <form
      onSubmit={handleSubmit((data) => {
        console.warn("Values:", data);
        console.warn("Errors:", errors);
        onSubmit();
      })}
    >
      <div className="space-y-8">
        {isShowAlarm && (
          <div className="border border-blue-400 bg-blue-100 py-2 px-3 flex md:space-x-1 space-x-0.5 rounded-md justify-start items-center">
            <div>
              <BiInfoCircle className="w-6 h-6 text-blue-400" />
            </div>
            <div className="text-blue-400">
              to create a new service please select service type
            </div>
          </div>
        )}

        {/* type */}
        <div className="space-y-2 w-full text-start">
          <Typography required as="div">
            select service type
          </Typography>
          <Controller
            name="type"
            control={control}
            render={({ field: { onChange } }) => {
              return (
                <SelectBox
                  options={types}
                  value={watch("type") + ""}
                  onChange={onChange}
                  placeholder="Select service"
                  className="w-full"
                />
              );
            }}
          />
        </div>

        {selectedType && (
          <div className="space-y-4">
            {/* Hard Disk */}
            <div className="space-y-2 w-full text-start">
              <Typography required as="div">
                Hard Disk (GB)
              </Typography>
              <Input
                type="number"
                placeholder={hosting ? "50" : "100"}
                {...register(`hard_disk`, {})}
                error={errors.hard_disk?.message}
              />
              <Typography as="div" variant="caption">
                {hosting ? "Recommended >= 10GB " : "Minimum 20GB "}
              </Typography>
            </div>

            {hosting && (
              <div className="space-y-4">
                {/* email */}
                <div className="space-y-2 w-full text-start">
                  <Typography required as="div">
                    Email Account
                  </Typography>

                  <Input
                    type="text"
                    {...register(`email`)}
                    error={errors.email?.message}
                  />
                  <Typography as="div" variant="caption">
                    Number of email accounts
                  </Typography>
                </div>
                {/* addon domain */}
                <div className="space-y-2 w-full text-start">
                  <Typography required as="div">
                    Addon Domain
                  </Typography>
                  <Input
                    type="number"
                    {...register(`addon_domain`)}
                    placeholder="10"
                    error={errors.addon_domain?.message}
                  />
                  <Typography as="div" variant="caption">
                    Minimum 0
                  </Typography>
                </div>
              </div>
            )}

            {!hosting && (
              <div className="space-y-4">
                {/* RAM  */}
                <div className="space-y-2 w-full text-start">
                  <Typography required as="div">
                    RAM (GB)
                  </Typography>
                  <Input
                    type="text"
                    {...register(`ram`)}
                    placeholder="16"
                    error={errors.ram?.message}
                  />
                  <Typography as="div" variant="caption">
                    Number of CPU cores
                  </Typography>
                </div>

                {/* cpu count */}
                <div className="space-y-2 w-full text-start">
                  <Typography required as="div">
                    CPU Count
                  </Typography>
                  <Input
                    type="text"
                    {...register(`cpu_count`)}
                    error={errors.cpu_count?.message}
                  />
                  <Typography as="div" variant="caption">
                    Number of CPU cores
                  </Typography>
                </div>
              </div>
            )}

            {/* Bandwidth */}
            <div className="space-y-2 w-full text-start">
              <Typography required as="div">
                Bandwidth (GB)
              </Typography>
              <Input
                type="number"
                placeholder={hosting ? "100" : "200"}
                {...register(`band_width`)}
                error={errors.band_width?.message}
              />
              <Typography as="div" variant="caption">
                can be -1 or bigger than 1, zero not allowed
              </Typography>
            </div>
          </div>
        )}
      </div>
      <Dialog.Footer>
        <div className="absolute md:relative bottom-3 md:bottom-auto md:right-auto right-4 border-t md:mt-10 border-t-gray-300 w-full pt-4 left-0">
          <div className="flex justify-end items-center space-x-2 px-4">
            <Button variant="default-outlined" onClick={() => onClose()}>
              cancel
            </Button>
            <Button variant="default" type="submit" disabled={isDisable}>
              Submit
            </Button>
          </div>
        </div>
      </Dialog.Footer>
    </form>
  );
}
