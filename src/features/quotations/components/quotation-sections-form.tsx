import { useFieldArray, useFormContext } from "react-hook-form";
import type { QuotationFormValues } from "../types/quotation-form.types";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { Plus, Trash2 } from "lucide-react";

export function QuotationSectionsForm() {
  const { control } = useFormContext<QuotationFormValues>();

  const {
    fields: sections,
    append: appendSection,
    remove: removeSection,
  } = useFieldArray({
    control,
    name: "sections",
  });

  return (
    <Card>
      <CardHeader className="flex flex-row justify-between items-center">
        <CardTitle>Room-wise Quotation</CardTitle>

        <Button
          type="button"
          size="sm"
          onClick={() =>
            appendSection({
              title: "",
              items: [
                {
                  description: "",
                  unit: "Nos",
                  quantity: 1,
                  rate: 0,
                },
              ],
            })
          }
        >
          <Plus className="mr-2 w-4 h-4" />
          Add Room
        </Button>
      </CardHeader>

      <CardContent className="space-y-6">
        {sections.map((section, sectionIndex) => (
          <QuotationSectionFields
            key={section.id}
            sectionIndex={sectionIndex}
            canRemove={sections.length > 1}
            onRemove={() => removeSection(sectionIndex)}
          />
        ))}
      </CardContent>
    </Card>
  );
}

interface QuotationSectionFieldsProps {
  sectionIndex: number;
  canRemove: boolean;
  onRemove: () => void;
}

function QuotationSectionFields({
  sectionIndex,
  canRemove,
  onRemove,
}: QuotationSectionFieldsProps) {
  const {
    control,
    register,
    formState: { errors },
  } = useFormContext<QuotationFormValues>();

  const itemArrayName = `sections.${sectionIndex}.items` as const;

  const {
    fields: items,
    append: appendItem,
    remove: removeItem,
  } = useFieldArray({
    control,
    name: itemArrayName,
  });

  const sectionError = errors.sections?.[sectionIndex];

  return (
    <div className="space-y-4 p-4 border rounded-lg">
      <div className="flex items-end gap-3">
        <div className="flex-1 space-y-2">
          <Label>Room / Section Name *</Label>
          <Input
            placeholder="e.g. Living Room"
            {...register(`sections.${sectionIndex}.title` as const)}
          />
          {sectionError?.title && (
            <p className="text-destructive text-sm">
              {sectionError.title.message}
            </p>
          )}
        </div>

        <Button
          type="button"
          variant="outline"
          size="icon"
          disabled={!canRemove}
          onClick={onRemove}
          aria-label="Remove room"
        >
          <Trash2 className="w-4 h-4" />
        </Button>
      </div>

      <div className="space-y-3">
        {items.map((item, itemIndex) => (
          <div
            key={item.id}
            className="gap-3 grid sm:grid-cols-2 lg:grid-cols-5 bg-muted/40 p-3 rounded-md"
          >
            <div className="space-y-2 lg:col-span-2">
              <Label>Item Description *</Label>
              <Input
                placeholder="e.g. TV Unit"
                {...register(
                  `sections.${sectionIndex}.items.${itemIndex}.description` as const,
                )}
              />
              {sectionError?.items?.[itemIndex]?.description && (
                <p className="text-destructive text-sm">
                  {sectionError.items[itemIndex].description.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label>Unit *</Label>
              <Input
                placeholder="Nos"
                {...register(
                  `sections.${sectionIndex}.items.${itemIndex}.unit` as const,
                )}
              />
            </div>

            <div className="space-y-2">
              <Label>Quantity *</Label>
              <Input
                type="number"
                min="0.01"
                step="any"
                {...register(
                  `sections.${sectionIndex}.items.${itemIndex}.quantity` as const,
                  { valueAsNumber: true },
                )}
              />
              {sectionError?.items?.[itemIndex]?.quantity && (
                <p className="text-destructive text-sm">
                  {sectionError.items[itemIndex].quantity.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label>Rate (₹) *</Label>
              <div className="flex gap-2">
                <Input
                  type="number"
                  min="0"
                  step="0.01"
                  {...register(
                    `sections.${sectionIndex}.items.${itemIndex}.rate` as const,
                    { valueAsNumber: true },
                  )}
                />

                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  disabled={items.length === 1}
                  onClick={() => removeItem(itemIndex)}
                  aria-label="Remove item"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={() =>
          appendItem({
            description: "",
            unit: "Nos",
            quantity: 1,
            rate: 0,
          })
        }
      >
        <Plus className="mr-2 w-4 h-4" />
        Add Item
      </Button>
    </div>
  );
}