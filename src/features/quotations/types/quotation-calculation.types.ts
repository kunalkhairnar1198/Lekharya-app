export interface QuotationItemCalculation {
  itemId?: string;
  description: string;
  quantity: number;
  rate: number;
  amount: number;
}

export interface QuotationSectionCalculation {
  sectionId?: string;
  title: string;
  items: QuotationItemCalculation[];
  subtotal: number;
}

export interface QuotationCalculation {
  sections: QuotationSectionCalculation[];
  subtotal: number;
  designFee: number;
  taxableAmount: number;
  gstRate: number;
  gstAmount: number;
  grandTotal: number;
}