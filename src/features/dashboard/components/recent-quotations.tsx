
import { MoreHorizontal, Search } from "lucide-react";

import type { Quotation } from "../types/quotation.types";
import { currency } from "../utils/currency";

interface RecentQuotationsProps {
  quotes: Quotation[];
  search: string;
  onSearchChange: (value: string) => void;
}

export function RecentQuotations({
  quotes,
  search,
  onSearchChange,
}: RecentQuotationsProps) {
  return (
    <section className="bg-white border border-[#eaecf0] rounded-xl overflow-hidden">
      <div className="flex sm:flex-row flex-col justify-between sm:items-center gap-4 p-5 border-[#eaecf0] border-b">
        <div>
          <h3 className="font-semibold text-[#202c45] text-sm">
            Recent quotations
          </h3>
          <p className="mt-1 text-gray-400 text-xs">
            Your latest quotation records
          </p>
        </div>

        <div className="relative">
          <Search
            size={15}
            className="top-1/2 left-3 absolute text-gray-400 -translate-y-1/2"
          />

          <input
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search quotations..."
            className="py-2 pr-3 pl-9 border border-[#eaecf0] focus:border-[#7187a7] rounded-lg outline-none w-full sm:w-64 text-xs"
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[700px] text-left">
          <thead className="bg-[#fafbfc] font-semibold text-[10px] text-gray-400 tracking-wide">
            <tr>
              <th className="px-5 py-4">QUOTATION ID</th>
              <th className="px-5 py-4">CUSTOMER / PROJECT</th>
              <th className="px-5 py-4">DATE</th>
              <th className="px-5 py-4">AMOUNT</th>
              <th className="px-5 py-4">STATUS</th>
              <th className="px-5 py-4" />
            </tr>
          </thead>

          <tbody className="divide-y divide-[#f0f1f3]">
            {quotes.map((quote) => (
              <tr
                key={quote.id}
                className="hover:bg-[#fafbfc] transition"
              >
                <td className="px-5 py-4 font-semibold text-[#536987] text-xs">
                  {quote.id}
                </td>

                <td className="px-5 py-4">
                  <p className="font-semibold text-gray-800 text-xs">
                    {quote.client}
                  </p>
                  <p className="mt-1 text-[11px] text-gray-400">
                    {quote.project}
                  </p>
                </td>

                <td className="px-5 py-4 text-gray-500 text-xs">
                  {quote.date}
                </td>

                <td className="px-5 py-4 font-semibold text-gray-800 text-xs">
                  {currency(quote.amount)}
                </td>

                <td className="px-5 py-4">
                  <span
                    className={`rounded-full px-3 py-1 text-[10px] font-semibold ${
                      quote.status === "Accepted"
                        ? "bg-green-50 text-green-700"
                        : quote.status === "Pending"
                          ? "bg-amber-50 text-amber-700"
                          : "bg-gray-100 text-gray-500"
                    }`}
                  >
                    {quote.status}
                  </span>
                </td>

                <td className="px-5 py-4 text-gray-400 text-right">
                  <button
                    type="button"
                    aria-label={`More options for ${quote.id}`}
                  >
                    <MoreHorizontal size={18} />
                  </button>
                </td>
              </tr>
            ))}

            {quotes.length === 0 && (
              <tr>
                <td
                  colSpan={6}
                  className="p-8 text-gray-400 text-xs text-center"
                >
                  No quotations found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
