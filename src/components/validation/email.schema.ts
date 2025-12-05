import { dictionary } from '@/translations/en';
import { z } from 'zod';

export const emailSchema = z
  .string()
  .trim()
  .min(1, dictionary.error_message.email_required)
  .email(dictionary.error_message.email_invalid);
