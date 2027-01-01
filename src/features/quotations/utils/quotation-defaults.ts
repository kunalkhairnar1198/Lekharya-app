import type { Quotation } from "../types/quotation.types";

export function createDefaultQuotation(): Quotation {
  const today = new Date().toISOString().slice(0, 10);

  return {
    customer: {
      name: "",
      phone: "",
      email: "",
      address: "",
    },
    projectName: "",
    quotationDate: today,
    validUntil: "",
    status: "Draft",
    sections: [
      {
        title: "Living Room",
        items: [
          {
            description: "",
            unit: "Nos",
            quantity: 1,
            rate: 0,
          },
        ],
      },
    ],
    designFee: 0,
    gstRate: 18,
    notes: "",
    termsAndConditions: "",
  };
}