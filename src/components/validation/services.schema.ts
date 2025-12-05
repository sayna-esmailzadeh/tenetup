import { z } from "zod";
import { emailSchema } from "./email.schema";
import { dictionary } from "@/translations/en";

const bandWidthSchema = z.number().refine((val) => val === -1 || val > 1, {
  message: dictionary.error_message.band_width_invalid,
});

const hostingSchema = z.object({
  type: z.literal("hosting"),

  hard_disk: z.number().min(1, dictionary.error_message.hard_disk_required),

  email: emailSchema,

  addon_domain: z
    .number()
    .min(1, dictionary.error_message.addon_domain_required),

  band_width: bandWidthSchema,

  ram: z.number().optional(),
  cpu_count: z.number().optional(),
});

const vpsSchema = z.object({
  type: z.literal("vps"),

  hard_disk: z.number().min(20, dictionary.error_message.hard_disk_min_vps),

  ram: z.number().min(1, dictionary.error_message.ram_required),
  cpu_count: z.number().min(1, dictionary.error_message.cpu_required),

  band_width: bandWidthSchema,

  email: emailSchema.optional(),
  addon_domain: z.number().optional(),
});

export const servicesSchema = z.discriminatedUnion("type", [
  hostingSchema,
  vpsSchema,
]);

export type ServiceCreateType = z.infer<typeof servicesSchema>;

export type ServiceType = ServiceCreateType & {
  _id: number;
};
