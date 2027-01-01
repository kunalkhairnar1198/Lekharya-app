import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import App from "./App";
import "./index.css";

import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryProvider } from "@/app/providers/query-provider";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <QueryProvider>
      <TooltipProvider>
        <App />
      </TooltipProvider>
    </QueryProvider>
  </StrictMode>
);