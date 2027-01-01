import { useWatch, useFormContext } from "react-hook-form";
import type { QuotationFormValues } from "../types/quotation-form.types";
import { calculateQuotation } from "../utils/quotation-calculations";
import { currency } from "@/features/dashboard/utils/currency";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";

export function QuotationSummary() {
  const { control, register } = useFormContext<QuotationFormValues>();

  const values = useWatch({ control });

  // useWatch returns a deep-partial snapshot while the user is typing, and empty
  // number inputs yield NaN, so fill in safe defaults before calculating.
  const calculation = calculateQuotation({
    sections: (values.sections ?? []).map((section) => ({
      id: section.id,
      title: section.title ?? "",
      items: (section.items ?? []).map((item) => ({
        id: item.id,
        description: item.description ?? "",
        unit: item.unit ?? "",
        quantity: toFiniteNumber(item.quantity),
        rate: toFiniteNumber(item.rate),
      })),
    })),
    designFee: toFiniteNumber(values.designFee),
    gstRate: toFiniteNumber(values.gstRate),
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle>Quotation Summary</CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="space-y-2">
          {calculation.sections.map((section, index) => (
            <div
              key={section.sectionId ?? `${section.title}-${index}`}
              className="flex justify-between text-sm"
            >
              <span className="text-muted-foreground">
                {section.title || `Room ${index + 1}`}
              </span>
              <span>{currency(section.subtotal)}</span>
            </div>
          ))}
        </div>

        <Separator />

        <div className="flex justify-between text-sm">
          <span>Subtotal</span>
          <span>{currency(calculation.subtotal)}</span>
        </div>

        <div className="gap-3 grid sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="design-fee">Design Fee (₹)</Label>
            <Input
              id="design-fee"
              type="number"
              min="0"
              step="0.01"
              {...register("designFee", { valueAsNumber: true })}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="gst-rate">GST (%)</Label>
            <Input
              id="gst-rate"
              type="number"
              min="0"
              max="100"
              step="0.01"
              {...register("gstRate", { valueAsNumber: true })}
            />
          </div>
        </div>

        <Separator />

        <div className="flex justify-between text-sm">
          <span>Design Fee</span>
          <span>{currency(calculation.designFee)}</span>
        </div>

        <div className="flex justify-between text-sm">
          <span>Taxable Amount</span>
          <span>{currency(calculation.taxableAmount)}</span>
        </div>

        <div className="flex justify-between text-sm">
          <span>GST ({calculation.gstRate}%)</span>
          <span>{currency(calculation.gstAmount)}</span>
        </div>

        <Separator />

        <div className="flex justify-between items-center">
          <span className="font-semibold">Grand Total</span>
          <span className="font-bold text-xl">
            {currency(calculation.grandTotal)}
          </span>
        </div>
      </CardContent>
    </Card>
  );
}

function toFiniteNumber(value: number | undefined): number {
  return value !== undefined && Number.isFinite(value) ? value : 0;
}
