
import { createBrowserRouter, Navigate } from "react-router-dom";

import { AppLayout } from "@/app/layouts/app-layout";

import { DashboardPage } from "@/features/dashboard/pages/dashboard-page";
import { QuotationsPage } from "@/features/quotations/pages/quotations-page";
import { QuotationDetailsPage } from "@/features/quotations/pages/quotation-details-page";
import { BillsPage } from "@/features/bills/pages/bills-page";
import { CustomersPage } from "@/features/customers/pages/customers-page";
import { SettingsPage } from "@/features/settings/pages/settings-page";
import { QuotationEditPage } from "@/features/quotations/pages/quotation-edit-page";
export const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      {
        index: true,
        element: <Navigate to="/dashboard" replace />,
      },
      {
        path: "dashboard",
        element: <DashboardPage />,
      },
      {
        path: "quotations",
        element: <QuotationsPage />,
      },
      {
        path: "quotations/new",
        element: <QuotationsPage />,
      },
      {
        path: "quotations/:id",
        element: <QuotationDetailsPage />,
      },
      {
        path: "quotations/:id/edit",
        element: <QuotationEditPage />,
      },
      {
        path: "bills",
        element: <BillsPage />,
      },
      {
        path: "customers",
        element: <CustomersPage />,
      },
      {
        path: "settings",
        element: <SettingsPage />,
      },
      {
        path: "*",
        element: <Navigate to="/dashboard" replace />,
      },
    ],
  },
]);
