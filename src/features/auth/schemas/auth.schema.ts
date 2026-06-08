
import { z } from 'zod';

export const loginSchema = z.object({
  username: z
    .string()
    .min(1, 'نام کاربری الزامیه'),
  password: z
    .string()
    .min(1, 'رمز عبور الزامیه'),
});

export type LoginFormData = z.infer<typeof loginSchema>;
