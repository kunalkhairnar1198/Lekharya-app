import { useFormContext } from "react-hook-form";
import type { QuotationFormValues } from "../types/quotation-form.types";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function ProjectDetailsForm() {
  const {
    register,
    formState: { errors },
  } = useFormContext<QuotationFormValues>();

  return (
    <Card>
      <CardHeader>
        <CardTitle>Project Details</CardTitle>
      </CardHeader>

      <CardContent className="gap-4 grid sm:grid-cols-2">
        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="project-name">Project Name *</Label>
          <Input
            id="project-name"
            placeholder="e.g. 3 BHK Interior Design"
            {...register("projectName")}
          />
          {errors.projectName && (
            <p className="text-destructive text-sm">
              {errors.projectName.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="quotation-date">Quotation Date *</Label>
          <Input
            id="quotation-date"
            type="date"
            {...register("quotationDate")}
          />
          {errors.quotationDate && (
            <p className="text-destructive text-sm">
              {errors.quotationDate.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="valid-until">Valid Until</Label>
          <Input
            id="valid-until"
            type="date"
            {...register("validUntil")}
          />
          {errors.validUntil && (
            <p className="text-destructive text-sm">
              {errors.validUntil.message}
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}