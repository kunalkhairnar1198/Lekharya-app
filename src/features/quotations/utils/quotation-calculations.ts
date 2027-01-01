import type { Quotation } from "../types/quotation.types";
import type {
  QuotationCalculation,
  QuotationSectionCalculation,
} from "../types/quotation-calculation.types";

export function calculateItemAmount(
  quantity: number,
  rate: number,
): number {
  return roundCurrency(quantity * rate);
}

export function calculateSectionSubtotal(
  items: Quotation["sections"][number]["items"],
): number {
  return roundCurrency(
    items.reduce(
      (total, item) => total + calculateItemAmount(item.quantity, item.rate),
      0,
    ),
  );
}

export function calculateQuotation(
  quotation: Pick<Quotation, "sections" | "designFee" | "gstRate">,
): QuotationCalculation {
  const sections: QuotationSectionCalculation[] = quotation.sections.map(
    (section) => ({
      sectionId: section.id,
      title: section.title,
      items: section.items.map((item) => ({
        itemId: item.id,
        description: item.description,
        quantity: item.quantity,
        rate: item.rate,
        amount: calculateItemAmount(item.quantity, item.rate),
      })),
      subtotal: calculateSectionSubtotal(section.items),
    }),
  );

  const subtotal = roundCurrency(
    sections.reduce((total, section) => total + section.subtotal, 0),
  );

  const designFee = roundCurrency(quotation.designFee);
  const taxableAmount = roundCurrency(subtotal + designFee);
  const gstAmount = roundCurrency(
    (taxableAmount * quotation.gstRate) / 100,
  );

  return {
    sections,
    subtotal,
    designFee,
    taxableAmount,
    gstRate: quotation.gstRate,
    gstAmount,
    grandTotal: roundCurrency(taxableAmount + gstAmount),
  };
}

function roundCurrency(amount: number): number {
  return Math.round((amount + Number.EPSILON) * 100) / 100;
}