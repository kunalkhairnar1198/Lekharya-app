import type { z } from "zod";
import type { quotationSchema } from "../schemas/quotation.schema";

export type QuotationFormValues = z.input<typeof quotationSchema>;

export type ValidatedQuotationFormValues = z.output<
  typeof quotationSchema
>;