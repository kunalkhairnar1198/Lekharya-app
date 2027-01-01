
import type { FormEvent } from "react";
import { X } from "lucide-react";

interface CreateQuotationDialogProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (clientName: string, projectName: string) => void;
}

export function CreateQuotationDialog({
  open,
  onClose,
  onSubmit,
}: CreateQuotationDialogProps) {
  if (!open) return null;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const clientName = String(formData.get("clientName") ?? "").trim();
    const projectName = String(formData.get("projectName") ?? "").trim();

    if (!clientName || !projectName) return;

    onSubmit(clientName, projectName);
  }

  return (
    <div className="z-50 fixed inset-0 flex justify-center items-center bg-black/40 p-4">
      <form
        onSubmit={handleSubmit}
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
            onClick={onClose}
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
          name="clientName"
          placeholder="Enter customer name"
          className="mb-5 px-3 py-3 border border-gray-200 focus:border-[#7187a7] rounded-lg outline-none w-full text-sm"
        />

        <label className="block mb-2 font-medium text-gray-600 text-xs">
          Project name
        </label>

        <input
          required
          name="projectName"
          placeholder="e.g. 3 BHK Interior Design"
          className="px-3 py-3 border border-gray-200 focus:border-[#7187a7] rounded-lg outline-none w-full text-sm"
        />

        <div className="flex justify-end gap-3 mt-7">
          <button
            type="button"
            onClick={onClose}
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
  );
}
