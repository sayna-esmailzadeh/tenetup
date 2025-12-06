import { z } from "zod";
import { emailSchema } from "./email.schema";
import { dictionary } from "@/translations/en";
import { zodResolver } from "@hookform/resolvers/zod";

export const SERVICE_TYPES = ["hosting", "vps"] as const;

// Hosting Schema
const hostingSchema = z.object({
  type: z.literal("hosting"),

  // Hard Disk: min 10 GB
  hard_disk: z.coerce
    .number({ error: dictionary.error_message.hard_disk_required })
    .min(1, dictionary.error_message.hard_disk_required),

  // Email Accounts: numeric, min 1
  email: emailSchema,

  // Addon Domains: numeric, min 0
  addon_domain: z.coerce
    .number({ error: dictionary.error_message.addon_domain_required })
    .min(1, dictionary.error_message.addon_domain_required),

  // Bandwidth: numeric, min 0 (allow -1 for special case)
  band_width: z.coerce
    .number({ error: dictionary.error_message.band_width_required })
    .refine((val) => val === -1 || val > 0, {
      message: dictionary.error_message.band_width_invalid,
    }),

  ram: z.coerce.number().optional(),
  cpu_count: z.coerce.number().optional(),
});

// VPS Schema
const vpsSchema = z.object({
  type: z.literal("vps"),

  // Hard Disk: min 20 GB
  hard_disk: z.coerce
    .number({ error: dictionary.error_message.hard_disk_min_vps })
    .min(20, dictionary.error_message.hard_disk_min_vps),

  // RAM: numeric, min 1 GB
  ram: z.coerce
    .number({ error: dictionary.error_message.ram_required })
    .min(1, dictionary.error_message.ram_required),

  // CPU Count: numeric, min 1
  cpu_count: z.coerce
    .number({ error: dictionary.error_message.cpu_required })
    .min(1, dictionary.error_message.cpu_required),

  // Bandwidth: numeric, min 0 (allow -1 for special case)
  band_width: z.coerce
    .number({ error: dictionary.error_message.band_width_required })
    .refine((val) => val === -1 || val > 0, {
      message: dictionary.error_message.band_width_invalid,
    }),

  // Optional
  email: emailSchema.optional(),
  addon_domain: z.coerce.number().min(0).optional(),
});

// Discriminated Union
export const servicesSchema = z.discriminatedUnion("type", [
  hostingSchema,
  vpsSchema,
]);

// Service with ID
export const serviceTypeSchema = z.intersection(
  servicesSchema,
  z.object({
    _id: z.number(),
  })
);

// Types
export type ServiceCreateType = z.infer<typeof servicesSchema>;
export type ServiceType = z.infer<typeof serviceTypeSchema>;
export type ServiceTypeName = (typeof SERVICE_TYPES)[number];

// Resolver
export const serviceFormResolver = zodResolver(servicesSchema);
