
import { ArrowUpRight, IndianRupee } from "lucide-react";

import type { Quotation } from "../types/quotation.types";
import { currency } from "../utils/currency";

interface QuotationValueCardProps {
  quotes: Quotation[];
}

export function QuotationValueCard({ quotes }: QuotationValueCardProps) {
  const totalValue = quotes.reduce(
    (sum, quote) => sum + quote.amount,
    0
  );

  return (
    <div className="xl:col-span-2 bg-[#263d63] p-6 rounded-xl text-white">
      <div className="flex justify-between items-center">
        <div>
          <p className="text-white/60 text-xs">QUOTATION VALUE</p>

          <p className="mt-2 font-semibold text-3xl">
            {currency(totalValue)}
          </p>

          <p className="mt-2 text-white/60 text-xs">
            Combined value of sample quotations
          </p>
        </div>

        <div className="bg-white/10 p-3 rounded-xl">
          <IndianRupee size={24} />
        </div>
      </div>

      <div className="flex items-center gap-2 mt-7 text-white/70 text-xs">
        <ArrowUpRight size={15} />
        Manage your quotations and track customer approvals
      </div>
    </div>
  );
}
