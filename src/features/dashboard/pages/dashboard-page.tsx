
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

import { DashboardStats } from "../components/dashboard-stats";
import { DashboardWelcome } from "../components/dashboard-welcome";
import { QuotationValueCard } from "../components/quotation-value-card";
import { QuickActions } from "../components/quick-actions";
import { RecentQuotations } from "../components/recent-quotations";
import { CreateQuotationDialog } from "../components/create-quotation-dialog";

import { initialQuotes } from "../data/mock-quotations";
import type { Quotation } from "../types/quotation.types";

export function DashboardPage() {
  const navigate = useNavigate();

  const [quotes, setQuotes] = useState<Quotation[]>(initialQuotes);
  const [search, setSearch] = useState("");
  const [showNewQuote, setShowNewQuote] = useState(false);

  const filteredQuotes = useMemo(
    () =>
      quotes.filter((quote) =>
        `${quote.id} ${quote.client} ${quote.project}`
          .toLowerCase()
          .includes(search.toLowerCase()),
      ),
    [quotes, search],
  );

  function handleCreateQuotation(
    clientName: string,
    projectName: string,
  ) {
    const newQuote: Quotation = {
      id: `LKH-2027-${String(quotes.length + 1).padStart(3, "0")}`,
      client: clientName,
      project: projectName,
      date: new Date().toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
      amount: 0,
      status: "Draft",
    };

    setQuotes((current) => [newQuote, ...current]);
    setShowNewQuote(false);

    toast.success("Quotation draft created successfully");

    navigate("/quotations");
  }

  return (
    <>
      <DashboardWelcome
        onCreateQuotation={() => setShowNewQuote(true)}
      />

      <DashboardStats quotes={quotes} />

      <section className="gap-4 grid grid-cols-1 xl:grid-cols-3 mb-8">
        <QuotationValueCard quotes={quotes} />

        <QuickActions
          onCreateQuotation={() => setShowNewQuote(true)}
          onViewBills={() => navigate("/bills")}
        />
      </section>

      <RecentQuotations
        quotes={filteredQuotes}
        search={search}
        onSearchChange={setSearch}
      />

      <p className="mt-6 text-[10px] text-gray-400 text-center">
        LEKHARYA · Business made simpler.
      </p>

      <CreateQuotationDialog
        open={showNewQuote}
        onClose={() => setShowNewQuote(false)}
        onSubmit={handleCreateQuotation}
      />
    </>
  );
}
