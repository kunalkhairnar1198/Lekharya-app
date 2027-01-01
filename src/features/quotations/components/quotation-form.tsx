import { FormProvider } from "react-hook-form";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";

import { useQuotationForm } from "../hooks/use-quotation-form";
import type { ValidatedQuotationFormValues } from "../types/quotation-form.types";

import { CustomerDetailsForm } from "./customer-details-form";
import { ProjectDetailsForm } from "./project-details-form";
import { QuotationSectionsForm } from "./quotation-sections-form";
import { QuotationSummary } from "./quotation-summary";

interface QuotationFormProps {
  onSubmit: (data: ValidatedQuotationFormValues) => Promise<void>;
  onCancel: () => void;
}

export function QuotationForm({
  onSubmit,
  onCancel,
}: QuotationFormProps) {
  const methods = useQuotationForm();

  async function handleFormSubmit(data: ValidatedQuotationFormValues) {
  try {
    await onSubmit(data);
    toast.success("Quotation saved successfully");
  } catch (error) {
    console.error("Failed to save quotation:", error);
    toast.error("Failed to save quotation. Please try again.");
  }
}

  return (
    <FormProvider {...methods}>
      <form
        onSubmit={methods.handleSubmit(handleFormSubmit)}
        className="space-y-6"
      >
        <CustomerDetailsForm />

        <ProjectDetailsForm />

        <QuotationSectionsForm />

        <QuotationSummary />

        <div className="flex flex-wrap justify-end gap-3">
          <Button
            type="button"
            variant="outline"
            onClick={onCancel}
          >
            Cancel
          </Button>

          <Button
            type="submit"
            disabled={methods.formState.isSubmitting}
          >
            Save Quotation
          </Button>
        </div>
      </form>
    </FormProvider>
  );
}