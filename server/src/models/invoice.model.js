import { z } from "zod";

export const CreateInvoiceSchema = z.object({
  invoice_no: z.string().optional(),
  customer_code: z.string().min(1, "Customer code is required"),
  invoice_date: z.string().min(1, "Invoice date is required"), 
  vat_rate: z.coerce.number().min(0).max(1).default(0.07),
  sales_person_code: z.preprocess(
    (val) => (val === "" ? undefined : val), 
    z.string().optional()
  ),
  line_items: z
    .array(
      z.object({
        id: z.coerce.number().int().optional(),
        product_code: z.string().min(1, "Product code is required"),
        quantity: z.coerce.number().positive("Quantity must be greater than 0"),
        unit_price: z.coerce.number().nonnegative().optional(),
        line_discount_percent: z.coerce.number().min(0).max(100).default(0),
      }),
    )
    .min(1, "At least one line item is required"),
});