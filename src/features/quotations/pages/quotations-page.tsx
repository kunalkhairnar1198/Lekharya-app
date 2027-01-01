
import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Plus } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { QuotationForm } from "../components/quotation-form";
import type { ValidatedQuotationFormValues } from "../types/quotation-form.types";
import { quotationKeys, useQuotations } from "../hooks/use-quotations";
import { createQuotation } from "../services/quotation.repository";
import { calculateQuotation } from "../utils/quotation-calculations";
import {
  formatQuotationCurrency,
  formatQuotationReference,
} from "../utils/quotation-format";

export function QuotationsPage() {
  const [showForm, setShowForm] = useState(false);
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const {
    data: quotations = [],
    isPending,
    isError,
    error,
  } = useQuotations();

  async function handleCreateQuotation(
    data: ValidatedQuotationFormValues,
  ) {
    await createQuotation(data);

    await queryClient.invalidateQueries({
      queryKey: quotationKeys.all,
    });

    setShowForm(false);
  }

  if (showForm) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setShowForm(false)}
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>

          <div>
            <h1 className="font-bold text-2xl">Create Quotation</h1>
            <p className="text-muted-foreground text-sm">
              Add customer, project and quotation details.
            </p>
          </div>
        </div>

        <QuotationForm
          onSubmit={handleCreateQuotation}
          onCancel={() => setShowForm(false)}
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap justify-between items-center gap-4">
        <div>
          <h1 className="font-bold text-2xl">Quotations</h1>
          <p className="text-muted-foreground text-sm">
            Manage your customer quotations.
          </p>
        </div>

        <Button onClick={() => setShowForm(true)}>
          <Plus className="mr-2 w-4 h-4" />
          New Quotation
        </Button>
      </div>

      {isPending && (
        <div className="bg-white p-10 border rounded-xl text-center">
          <p className="text-muted-foreground text-sm">
            Loading quotations...
          </p>
        </div>
      )}

      {isError && (
        <div className="bg-white p-10 border rounded-xl text-center">
          <h2 className="font-semibold text-destructive">
            Unable to load quotations
          </h2>
          <p className="mt-2 text-muted-foreground text-sm">
            {error instanceof Error ? error.message : "An unexpected error occurred."}
          </p>
        </div>
      )}

      {!isPending && !isError && quotations.length === 0 && (
        <div className="bg-white p-10 border rounded-xl text-center">
          <h2 className="font-semibold">No quotations found</h2>
          <p className="mt-2 text-muted-foreground text-sm">
            Create your first quotation to get started.
          </p>
        </div>
      )}

      {!isPending && !isError && quotations.length > 0 && (
        <div className="bg-white border rounded-xl overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Reference</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Project</TableHead>
                <TableHead>Date</TableHead>
                <TableHead className="text-right">Total</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Sync</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {quotations.map((quotation) => {
                const calculation = calculateQuotation(quotation);

                return (
                  <TableRow
                    key={quotation.id}
                    onClick={() => navigate(`/quotations/${quotation.id}`)}
                    className="cursor-pointer"
                  >
                    <TableCell className="font-medium">
                      {/* The link gives keyboard and screen-reader access; the row click is a mouse shortcut. */}
                      <Link
                        to={`/quotations/${quotation.id}`}
                        onClick={(event) => event.stopPropagation()}
                        className="hover:underline underline-offset-4"
                      >
                        {formatQuotationReference(quotation)}
                      </Link>
                    </TableCell>

                    <TableCell>
                      <div className="font-medium">
                        {quotation.customer.name}
                      </div>
                      <div className="text-muted-foreground text-xs">
                        {quotation.customer.phone}
                      </div>
                    </TableCell>

                    <TableCell>{quotation.projectName}</TableCell>

                    <TableCell>{quotation.quotationDate}</TableCell>

                    <TableCell className="font-medium text-right">
                      {formatQuotationCurrency(calculation.grandTotal)}
                    </TableCell>

                    <TableCell>
                      <Badge variant="outline">
                        {quotation.status}
                      </Badge>
                    </TableCell>

                    <TableCell>
                      <Badge
                        variant={
                          quotation.syncStatus === "synced"
                            ? "default"
                            : "secondary"
                        }
                      >
                        {quotation.syncStatus}
                      </Badge>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
}
