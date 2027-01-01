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

export function CustomerDetailsForm() {
  const {
    register,
    formState: { errors },
  } = useFormContext<QuotationFormValues>();

  return (
    <Card>
      <CardHeader>
        <CardTitle>Customer Details</CardTitle>
      </CardHeader>

      <CardContent className="gap-4 grid sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="customer-name">Customer Name *</Label>
          <Input
            id="customer-name"
            placeholder="Enter customer name"
            {...register("customer.name")}
          />
          {errors.customer?.name && (
            <p className="text-destructive text-sm">
              {errors.customer.name.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="customer-phone">Phone Number *</Label>
          <Input
            id="customer-phone"
            placeholder="Enter phone number"
            {...register("customer.phone")}
          />
          {errors.customer?.phone && (
            <p className="text-destructive text-sm">
              {errors.customer.phone.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="customer-email">Email Address</Label>
          <Input
            id="customer-email"
            type="email"
            placeholder="Enter email address"
            {...register("customer.email")}
          />
          {errors.customer?.email && (
            <p className="text-destructive text-sm">
              {errors.customer.email.message}
            </p>
          )}
        </div>

        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="customer-address">Address</Label>
          <Input
            id="customer-address"
            placeholder="Enter customer address"
            {...register("customer.address")}
          />
        </div>
      </CardContent>
    </Card>
  );
}