import type { z } from "zod";

import type {
  quotationCustomerSchema,
  quotationItemSchema,
  quotationSchema,
  quotationSectionSchema,
  quotationStatusSchema,
} from "../schemas/quotation.schema";

export type QuotationStatus = z.infer<typeof quotationStatusSchema>;

export type QuotationItem = z.infer<typeof quotationItemSchema>;

export type QuotationSection = z.infer<typeof quotationSectionSchema>;

export type QuotationCustomer = z.infer<typeof quotationCustomerSchema>;

export type Quotation = z.infer<typeof quotationSchema>;