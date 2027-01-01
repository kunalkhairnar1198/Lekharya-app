
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { quotationSchema } from "../schemas/quotation.schema";
import type { QuotationFormValues } from "../types/quotation-form.types";
import { createDefaultQuotation } from "../utils/quotation-defaults";

export function useQuotationForm(
  initialValues?: QuotationFormValues,
) {
  return useForm<QuotationFormValues>({
    resolver: zodResolver(quotationSchema),
    defaultValues: initialValues ?? createDefaultQuotation(),
    mode: "onBlur",
  });
}
