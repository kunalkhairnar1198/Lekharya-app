import { useQueryClient } from "@tanstack/react-query";
import type { JSX } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

import { buttonVariants } from "@/components/ui/button";

import { QuotationForm } from "../components/quotation-form";
import { useQuotation, quotationKeys } from "../hooks/use-quotations";
import { updateQuotation } from "../services/quotation.repository";
import type { QuotationFormValues } from "../types/quotation-form.types";

export function QuotationEditPage(): JSX.Element {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const {
    data: quotation,
    isPending,
    isError,
    error,
  } = useQuotation(id ?? "");

  if (!id) {
    return <p>Invalid quotation ID.</p>;
  }

  if (isPending) {
    return <p className="text-muted-foreground">Loading quotation...</p>;
  }

  if (isError) {
    return (
      <div className="space-y-3">
        <p className="text-destructive">
          {error instanceof Error
            ? error.message
            : "Unable to load quotation."}
        </p>
        <Link to="/quotations" className={buttonVariants({ variant: "outline" })}>
          Back to quotations
        </Link>
      </div>
    );
  }

  if (!quotation) {
    return (
      <div className="space-y-3">
        <p>Quotation not found.</p>
        <Link to="/quotations" className={buttonVariants({ variant: "outline" })}>
          Back to quotations
        </Link>
      </div>
    );
  }

  // Narrowed copy: TypeScript does not carry the `!id` check into the handler below.
  const quotationId: string = id;

  const initialValues: QuotationFormValues = {
    quotationNumber: quotation.quotationNumber,
    customer: quotation.customer,
    projectName: quotation.projectName,
    quotationDate: quotation.quotationDate,
    validUntil: quotation.validUntil,
    status: quotation.status,
    sections: quotation.sections,
    designFee: quotation.designFee,
    gstRate: quotation.gstRate,
    notes: quotation.notes,
    termsAndConditions: quotation.termsAndConditions,
  };

  async function handleUpdate(
    data: Parameters<typeof updateQuotation>[1],
  ): Promise<void> {
    await updateQuotation(quotationId, data);

    await queryClient.invalidateQueries({
      queryKey: quotationKeys.all,
    });

    navigate(`/quotations/${quotationId}`);
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-bold text-2xl">Edit Quotation</h1>
        <p className="text-muted-foreground text-sm">
          Update customer, project and quotation details.
        </p>
      </div>

      <QuotationForm
        initialValues={initialValues}
        onSubmit={handleUpdate}
        onCancel={() => navigate(`/quotations/${quotationId}`)}
        submitLabel="Update Quotation"
        successMessage="Quotation updated successfully"
      />
    </div>
  );
}