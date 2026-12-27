import { z } from 'zod';

export const feedbackSchema = z.object({
  name: z.string().trim().min(1, 'Please enter your name.').max(120),
  email: z.string().trim().email('Please enter a valid email address.').max(254),
  message: z.string().trim().min(1, 'Please enter your message.').max(10000),
  trap: z.string().max(500).default(''),
});
