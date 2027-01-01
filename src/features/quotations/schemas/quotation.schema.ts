import { z } from "zod";

export const quotationStatusSchema = z.enum([
  "Draft",
  "Sent",
  "Accepted",
  "Rejected",
  "Expired",
]);

export const quotationItemSchema = z.object({
  id: z.string().optional(),
  description: z.string().trim().min(1, "Item description is required"),
  unit: z.string().trim().min(1, "Unit is required"),
  quantity: z.number().positive("Quantity must be greater than zero"),
  rate: z.number().min(0, "Rate cannot be negative"),
});

export const quotationSectionSchema = z.object({
  id: z.string().optional(),
  title: z.string().trim().min(1, "Room or section name is required"),
  items: z.array(quotationItemSchema).min(1, "Add at least one item"),
});

export const quotationCustomerSchema = z.object({
  customerId: z.string().optional(),
  name: z.string().trim().min(1, "Customer name is required"),
  phone: z.string().trim().min(1, "Phone number is required"),
  email: z.union([z.email(), z.literal("")]).optional(),
  address: z.string().optional(),
});

export const quotationSchema = z
  .object({
    quotationNumber: z.string().optional(),
    customer: quotationCustomerSchema,
    projectName: z.string().trim().min(1, "Project name is required"),
    quotationDate: z.string().min(1, "Quotation date is required"),
    validUntil: z.string().optional(),
    status: quotationStatusSchema,
    sections: z.array(quotationSectionSchema).min(1, "Add at least one section"),
    designFee: z.number().min(0, "Design fee cannot be negative"),
    gstRate: z.number().min(0).max(100, "GST rate cannot exceed 100%"),
    notes: z.string().optional(),
    termsAndConditions: z.string().optional(),
  })
  .refine(
    (data) =>
      !data.validUntil ||
      data.validUntil >= data.quotationDate,
    {
      message: "Validity date cannot be earlier than quotation date",
      path: ["validUntil"],
    },
  );