
import { Plus, ReceiptText } from "lucide-react";

interface QuickActionsProps {
  onCreateQuotation: () => void;
  onViewBills: () => void;
}

export function QuickActions({
  onCreateQuotation,
  onViewBills,
}: QuickActionsProps) {
  return (
    <div className="flex flex-col justify-between bg-white p-6 border border-[#eaecf0] rounded-xl">
      <div>
        <p className="font-medium text-gray-500 text-xs">QUICK ACTIONS</p>
        <p className="mt-1 font-semibold text-[#202c45] text-sm">
          Get things done
        </p>
      </div>

      <div className="space-y-3 mt-5">
        <button
          onClick={onCreateQuotation}
          className="flex justify-between items-center bg-[#f5f6f8] hover:bg-[#edf1f8] p-3 rounded-lg w-full font-medium text-xs"
        >
          New quotation
          <Plus size={16} />
        </button>

        <button
          onClick={onViewBills}
          className="flex justify-between items-center bg-[#f5f6f8] hover:bg-[#edf1f8] p-3 rounded-lg w-full font-medium text-xs"
        >
          View bills
          <ReceiptText size={16} />
        </button>
      </div>
    </div>
  );
}
