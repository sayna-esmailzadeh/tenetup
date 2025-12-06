import { z } from "zod";
import { emailSchema } from "./email.schema";
import { dictionary } from "@/translations/en";
import { zodResolver } from "@hookform/resolvers/zod";

export const SERVICE_TYPES = ["hosting", "vps"] as const;

const hostingSchema = z.object({
  type: z.literal("hosting"),

  hard_disk: z.coerce
    .number({ error: dictionary.error_message.hard_disk_required })
    .min(1, dictionary.error_message.hard_disk_required),

  email: emailSchema,

  addon_domain: z.coerce
    .number({ error: dictionary.error_message.addon_domain_required })
    .min(1, dictionary.error_message.addon_domain_required),

  band_width: z.coerce
    .number({ error: dictionary.error_message.band_width_invalid })
    .refine((val) => val === -1 || val > 1, {
      message: dictionary.error_message.band_width_invalid,
    }),

  ram: z.coerce.number().optional(),
  cpu_count: z.coerce.number().optional(),
});

const vpsSchema = z.object({
  type: z.literal("vps"),

  hard_disk: z.coerce
    .number({ error: dictionary.error_message.hard_disk_min_vps })
    .min(20, dictionary.error_message.hard_disk_min_vps),

  ram: z.coerce
    .number({ error: dictionary.error_message.ram_required })
    .min(1, dictionary.error_message.ram_required),

  cpu_count: z.coerce
    .number({ error: dictionary.error_message.cpu_required })
    .min(1, dictionary.error_message.cpu_required),

  band_width: z.coerce
    .number({ error: dictionary.error_message.band_width_invalid })
    .refine((val) => val === -1 || val > 1, {
      message: dictionary.error_message.band_width_invalid,
    }),

  email: emailSchema.optional(),
  addon_domain: z.coerce.number().optional(),
});

export const servicesSchema = z.discriminatedUnion("type", [
  hostingSchema,
  vpsSchema,
]);

export const serviceTypeSchema = z.intersection(
  servicesSchema,
  z.object({
    _id: z.number(),
  })
);

export type ServiceCreateType = z.infer<typeof servicesSchema>;

export type ServiceType = z.infer<typeof serviceTypeSchema>;

export type ServiceTypeName = (typeof SERVICE_TYPES)[number];

export const serviceFormResolver = zodResolver(servicesSchema);
