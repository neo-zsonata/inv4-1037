import { z } from "zod";

export const salespersonFormSchema = z.object({
  code: z.string().min(1, "Code should not be null"),
  name: z.string().min(1, "Name should not be null"),
  start_work_date: z.string().refine((val) => !isNaN(Date.parse(val)), {
    message: "Invalid date format",
    }),
});
