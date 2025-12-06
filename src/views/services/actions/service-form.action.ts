import { Resolver, useForm } from "react-hook-form";
import {
  SERVICE_TYPES,
  ServiceCreateType,
  serviceFormResolver,
  ServiceType,
} from "@/components/validation/services.schema";
import { useServiceContext } from "../contexts/services.context";

export type OptionType = { label: string; value: string };

export function ServiceFormAction(onClose: () => void, data?: ServiceType) {
  const form = useForm<ServiceCreateType>({
    resolver: serviceFormResolver as Resolver<ServiceCreateType, unknown>,
    defaultValues: { ...data },
  });

  const { createService, updateService } = useServiceContext();

  const onSubmit = form.handleSubmit(
    async (formData: ServiceCreateType) => {
      if (!!form.watch("type")) {
        console.log({ data, formData });
        if (data) {
          await updateService({ ...formData, _id: data._id });
        } else {
          await createService(formData);
        }
        onClose();
      }
    }
  );

  return {
    ...form,
    get isShowAlarm(): boolean {
      return !form.watch("type");
    },
    get types(): OptionType[] {
      return SERVICE_TYPES.map((m) => ({
        label: m.toUpperCase(),
        value: m as string,
      }));
    },

    get selectedType() {
      return form.watch("type");
    },
    get hosting() {
      return form.watch("type") === "hosting";
    },
    onSubmit,
    get isDisable() {
      return !form.watch("type");
    },
  };
}
