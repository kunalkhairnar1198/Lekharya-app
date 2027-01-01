
import { NavLink, Outlet } from "react-router-dom";
import {
  Bell,
  FileText,
  LayoutDashboard,
  ReceiptText,
  Settings,
  Users,
} from "lucide-react";

const navigation = [
  { label: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
  { label: "Quotations", path: "/quotations", icon: FileText },
  { label: "Bills & Invoices", path: "/bills", icon: ReceiptText },
  { label: "Customers", path: "/customers", icon: Users },
  { label: "Settings", path: "/settings", icon: Settings },
];

export function AppLayout() {
  return (
    <div className="bg-[#f7f8fa] min-h-screen text-[#20252d]">
      {/* Sidebar */}
      <aside className="hidden left-0 fixed inset-y-0 lg:flex lg:flex-col bg-white border-[#eaecf0] border-r w-[250px]">
        <div className="flex items-center px-6 border-[#eaecf0] border-b h-[76px]">
          <div>
            <h1 className="font-bold text-[#202c45] text-[23px] tracking-tight">
              LEKHARYA<span className="text-[#c18a48]">.</span>
            </h1>
            <p className="text-[10px] text-gray-400 tracking-[2px]">
              BUSINESS MANAGEMENT
            </p>
          </div>
        </div>

        <nav className="space-y-1 px-4 pt-7">
          <p className="mb-3 px-3 font-semibold text-[10px] text-gray-400 tracking-[1.5px]">
            WORKSPACE
          </p>

          {navigation.map(({ label, path, icon: Icon }) => (
            <NavLink
              key={path}
              to={path}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-3 text-[13px] font-medium transition ${
                  isActive
                    ? "bg-[#edf1f8] text-[#263d63]"
                    : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
                }`
              }
            >
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="mt-auto p-4 border-[#eaecf0] border-t">
          <div className="flex items-center gap-3 bg-[#f8f9fb] p-3 rounded-lg">
            <div className="flex justify-center items-center bg-[#263d63] rounded-full w-9 h-9 font-semibold text-white text-xs">
              KK
            </div>
            <div>
              <p className="font-semibold text-gray-800 text-xs">
                Business Owner
              </p>
              <p className="text-[10px] text-gray-400">Administrator</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main className="lg:ml-[250px] min-h-screen">
        <header className="top-0 z-20 sticky flex justify-between items-center bg-white/95 backdrop-blur px-5 sm:px-8 border-[#eaecf0] border-b h-[76px]">
          <div>
            <p className="text-[10px] text-gray-400">
              LEKHARYA / WORKSPACE
            </p>
            <h2 className="font-semibold text-sm">
              Business Management
            </h2>
          </div>

          <Bell size={19} className="text-gray-500" />
        </header>

        <div className="mx-auto p-5 sm:p-8 max-w-[1500px]">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
