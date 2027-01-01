
import { useMemo, useState } from "react";
import {
  LayoutDashboard,
  FileText,
  ReceiptText,
  Users,
  Settings,
  Plus,
  Search,
  Bell,
  ArrowUpRight,
  Clock3,
  CheckCircle2,
  CircleAlert,
  MoreHorizontal,
  Menu,
  X,
  IndianRupee,
} from "lucide-react";

const initialQuotes = [
  { id: "LKH-2027-001", client: "Aarav Mehta", project: "3 BHK Interior Design", date: "01 Jan 2027", amount: 485000, status: "Accepted" },
  { id: "LKH-2027-002", client: "Priya Sharma", project: "Modular Kitchen", date: "30 Dec 2026", amount: 185000, status: "Pending" },
  { id: "LKH-2027-003", client: "Rohan Patil", project: "Living Room Renovation", date: "28 Dec 2026", amount: 275000, status: "Draft" },
  { id: "LKH-2027-004", client: "Neha Deshmukh", project: "Full Home Interior", date: "26 Dec 2026", amount: 720000, status: "Accepted" },
];

const navigation = [
  { label: "Dashboard", icon: LayoutDashboard },
  { label: "Quotations", icon: FileText },
  { label: "Bills & Invoices", icon: ReceiptText },
  { label: "Customers", icon: Users },
];

const currency = (amount: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);

function App() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [search, setSearch] = useState("");
  const [quotes, setQuotes] = useState(initialQuotes);
  const [showNewQuote, setShowNewQuote] = useState(false);
  const [clientName, setClientName] = useState("");
  const [projectName, setProjectName] = useState("");
  const [mobileMenu, setMobileMenu] = useState(false);

  const filteredQuotes = useMemo(
    () =>
      quotes.filter((quote) =>
        `${quote.id} ${quote.client} ${quote.project}`
          .toLowerCase()
          .includes(search.toLowerCase()),
      ),
    [quotes, search],
  );

  function createQuote(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!clientName.trim() || !projectName.trim()) return;

    setQuotes((current) => [
      {
        id: `LKH-2027-${String(current.length + 1).padStart(3, "0")}`,
        client: clientName.trim(),
        project: projectName.trim(),
        date: new Date().toLocaleDateString("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }),
        amount: 0,
        status: "Draft",
      },
      ...current,
    ]);

    setClientName("");
    setProjectName("");
    setShowNewQuote(false);
    setActivePage("Quotations");
  }

  return (
    <div className="bg-[#f7f8fa] min-h-screen text-[#20252d]">
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-[250px] flex-col border-r border-[#eaecf0] bg-white transition-transform lg:translate-x-0 ${
          mobileMenu ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center px-6 border-[#eaecf0] border-b h-[76px]">
          <div>
            <h1 className="font-bold text-[#202c45] text-[23px] tracking-tight">
              LEKHARYA<span className="text-[#c18a48]">.</span>
            </h1>
            <p className="text-[10px] text-gray-400 tracking-[2px]">
              BUSINESS MANAGEMENT
            </p>
          </div>
          <button
            className="lg:hidden"
            onClick={() => setMobileMenu(false)}
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        <div className="px-4 pt-7">
          <p className="mb-3 px-3 font-semibold text-[10px] text-gray-400 tracking-[1.5px]">
            WORKSPACE
          </p>
          <nav className="space-y-1">
            {navigation.map(({ label, icon: Icon }) => (
              <button
                key={label}
                onClick={() => {
                  setActivePage(label);
                  setMobileMenu(false);
                }}
                className={`flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-[13px] font-medium transition ${
                  activePage === label
                    ? "bg-[#edf1f8] text-[#263d63]"
                    : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
                }`}
              >
                <Icon size={18} />
                {label}
              </button>
            ))}
          </nav>
        </div>

        <div className="space-y-1 mt-auto p-4 border-[#eaecf0] border-t">
          <button
            onClick={() => setActivePage("Settings")}
            className="flex items-center gap-3 hover:bg-gray-50 px-3 py-3 rounded-lg w-full text-[13px] text-gray-500"
          >
            <Settings size={18} /> Settings
          </button>
          <div className="flex items-center gap-3 bg-[#f8f9fb] mt-3 p-3 rounded-lg">
            <div className="flex justify-center items-center bg-[#263d63] rounded-full w-9 h-9 font-semibold text-white text-xs">
              KK
            </div>
            <div className="min-w-0">
              <p className="font-semibold text-gray-800 text-xs">Business Owner</p>
              <p className="text-[10px] text-gray-400">Administrator</p>
            </div>
          </div>
        </div>
      </aside>

      {mobileMenu && (
        <button
          className="lg:hidden z-30 fixed inset-0 bg-black/30"
          onClick={() => setMobileMenu(false)}
          aria-label="Close navigation"
        />
      )}

      <main className="lg:ml-[250px] min-h-screen">
        <header className="top-0 z-20 sticky flex justify-between items-center bg-white/95 backdrop-blur px-5 sm:px-8 border-[#eaecf0] border-b h-[76px]">
          <div className="flex items-center gap-3">
            <button
              className="lg:hidden"
              onClick={() => setMobileMenu(true)}
              aria-label="Open navigation"
            >
              <Menu size={21} />
            </button>
            <div>
              <p className="text-[10px] text-gray-400">WORKSPACE / OVERVIEW</p>
              <h2 className="font-semibold text-sm">{activePage}</h2>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button
              className="relative text-gray-500 hover:text-gray-900"
              aria-label="Notifications"
            >
              <Bell size={19} />
              <span className="-top-1 -right-1 absolute bg-[#c18a48] rounded-full w-2 h-2" />
            </button>
            <div className="hidden sm:block bg-gray-200 w-px h-8" />
            <span className="hidden sm:block text-gray-500 text-xs">
              01 January 2027
            </span>
          </div>
        </header>

        <div className="mx-auto p-5 sm:p-8 max-w-[1500px]">
          <section className="flex sm:flex-row flex-col justify-between sm:items-center gap-5 mb-8">
            <div>
              <p className="mb-1 font-medium text-[#b17c3d] text-xs">
                BUSINESS OVERVIEW
              </p>
              <h2 className="font-semibold text-[#202c45] text-2xl tracking-tight">
                Good morning!
              </h2>
              <p className="mt-1 text-gray-500 text-sm">
                Here's what's happening with your business.
              </p>
            </div>
            <button
              onClick={() => setShowNewQuote(true)}
              className="flex justify-center items-center gap-2 bg-[#263d63] hover:bg-[#1d304f] shadow-sm px-5 py-3 rounded-lg font-semibold text-white text-xs transition"
            >
              <Plus size={16} /> Create quotation
            </button>
          </section>

          <section className="gap-4 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 mb-8">
            {[
              { label: "Total quotations", value: String(quotes.length), note: "All recorded quotations", icon: FileText },
              { label: "Accepted", value: String(quotes.filter((q) => q.status === "Accepted").length), note: "Approved by customers", icon: CheckCircle2 },
              { label: "Pending approval", value: String(quotes.filter((q) => q.status === "Pending").length), note: "Awaiting customer response", icon: Clock3 },
              { label: "Draft quotations", value: String(quotes.filter((q) => q.status === "Draft").length), note: "Work in progress", icon: CircleAlert },
            ].map(({ label, value, note, icon: Icon }) => (
              <div key={label} className="bg-white p-5 border border-[#eaecf0] rounded-xl">
                <div className="flex justify-between items-center mb-5">
                  <p className="font-medium text-gray-500 text-xs">{label}</p>
                  <span className="bg-[#f1f3f7] p-2 rounded-lg text-[#536987]">
                    <Icon size={17} />
                  </span>
                </div>
                <p className="font-semibold text-[#202c45] text-3xl tracking-tight">
                  {value}
                </p>
                <p className="mt-2 text-[11px] text-gray-400">{note}</p>
              </div>
            ))}
          </section>

          <section className="gap-4 grid grid-cols-1 xl:grid-cols-3 mb-8">
            <div className="xl:col-span-2 bg-[#263d63] p-6 rounded-xl text-white">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-white/60 text-xs">QUOTATION VALUE</p>
                  <p className="mt-2 font-semibold text-3xl">
                    {currency(quotes.reduce((sum, q) => sum + q.amount, 0))}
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

            <div className="flex flex-col justify-between bg-white p-6 border border-[#eaecf0] rounded-xl">
              <div>
                <p className="font-medium text-gray-500 text-xs">QUICK ACTIONS</p>
                <p className="mt-1 font-semibold text-[#202c45] text-sm">
                  Get things done
                </p>
              </div>
              <div className="space-y-3 mt-5">
                <button
                  onClick={() => setShowNewQuote(true)}
                  className="flex justify-between items-center bg-[#f5f6f8] hover:bg-[#edf1f8] p-3 rounded-lg w-full font-medium text-xs"
                >
                  New quotation <Plus size={16} />
                </button>
                <button
                  onClick={() => setActivePage("Bills & Invoices")}
                  className="flex justify-between items-center bg-[#f5f6f8] hover:bg-[#edf1f8] p-3 rounded-lg w-full font-medium text-xs"
                >
                  View bills <ReceiptText size={16} />
                </button>
              </div>
            </div>
          </section>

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
                  onChange={(event) => setSearch(event.target.value)}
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
                    <th className="px-5 py-4"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#f0f1f3]">
                  {filteredQuotes.map((quote) => (
                    <tr key={quote.id} className="hover:bg-[#fafbfc] transition">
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
                        <button aria-label={`More options for ${quote.id}`}>
                          <MoreHorizontal size={18} />
                        </button>
                      </td>
                    </tr>
                  ))}
                  {filteredQuotes.length === 0 && (
                    <tr>
                      <td colSpan={6} className="p-8 text-gray-400 text-xs text-center">
                        No quotations found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>

          <p className="mt-6 text-[10px] text-gray-400 text-center">
            LEKHARYA · Business made simpler.
          </p>
        </div>
      </main>

      {showNewQuote && (
        <div className="z-50 fixed inset-0 flex justify-center items-center bg-black/40 p-4">
          <form
            onSubmit={createQuote}
            className="bg-white shadow-xl p-6 rounded-2xl w-full max-w-md"
          >
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="font-semibold text-[#202c45] text-lg">
                  Create quotation
                </h3>
                <p className="mt-1 text-gray-400 text-xs">
                  Start a new customer quotation.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowNewQuote(false)}
                aria-label="Close dialog"
              >
                <X size={20} />
              </button>
            </div>

            <label className="block mb-2 font-medium text-gray-600 text-xs">
              Customer name
            </label>
            <input
              required
              value={clientName}
              onChange={(event) => setClientName(event.target.value)}
              placeholder="Enter customer name"
              className="mb-5 px-3 py-3 border border-gray-200 focus:border-[#7187a7] rounded-lg outline-none w-full text-sm"
            />

            <label className="block mb-2 font-medium text-gray-600 text-xs">
              Project name
            </label>
            <input
              required
              value={projectName}
              onChange={(event) => setProjectName(event.target.value)}
              placeholder="e.g. 3 BHK Interior Design"
              className="px-3 py-3 border border-gray-200 focus:border-[#7187a7] rounded-lg outline-none w-full text-sm"
            />

            <div className="flex justify-end gap-3 mt-7">
              <button
                type="button"
                onClick={() => setShowNewQuote(false)}
                className="px-4 py-2.5 border border-gray-200 rounded-lg font-medium text-xs"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-[#263d63] px-5 py-2.5 rounded-lg font-semibold text-white text-xs"
              >
                Create draft
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

export default App;
