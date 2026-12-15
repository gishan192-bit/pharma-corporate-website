import { z } from "zod";

export const enquirySchema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
  phone: z.string().trim().max(30).optional().default(""),
  organisation: z.string().trim().max(150).optional().default(""),
  message: z.string().trim().min(1, "Please enter a message").max(2000),
  trap: z.string().max(200).optional().default(""),
});
export type EnquiryInput = z.input<typeof enquirySchema>;
