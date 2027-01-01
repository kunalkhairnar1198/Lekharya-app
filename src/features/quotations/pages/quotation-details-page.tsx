import { useState, type JSX, type ReactNode } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { ArrowLeft, Pencil, Trash2 } from 'lucide-react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { toast } from 'sonner'

import { Badge } from '@/components/ui/badge'
import { Button, buttonVariants } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'

import { DeleteQuotationDialog } from '../components/delete-quotation-dialog'
import { quotationKeys, useDeleteQuotation, useQuotation } from '../hooks/use-quotations'
import type { QuotationRecord } from '../types/quotation-record.types'
import { calculateQuotation } from '../utils/quotation-calculations'
import {
  formatDateTime,
  formatQuotationCurrency,
  formatQuotationReference,
} from '../utils/quotation-format'

export function QuotationDetailsPage(): JSX.Element {
  const { id = '' } = useParams()
  const { data: quotation, isPending, isError, error } = useQuotation(id)

  if (isPending) {
    return (
      <StatusMessage>
        <p className="text-sm text-muted-foreground">Loading quotation...</p>
      </StatusMessage>
    )
  }

  if (isError) {
    return (
      <StatusMessage>
        <h2 className="font-semibold text-destructive">Unable to load quotation</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          {error instanceof Error ? error.message : 'An unexpected error occurred.'}
        </p>
      </StatusMessage>
    )
  }

  if (!quotation) {
    return (
      <StatusMessage>
        <h2 className="font-semibold">Quotation not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          It may have been deleted, or the link is incorrect.
        </p>
        <Link
          to="/quotations"
          className={buttonVariants({ variant: 'outline', className: 'mt-4' })}
        >
          Back to quotations
        </Link>
      </StatusMessage>
    )
  }

  return <QuotationDetails quotation={quotation} />
}

interface QuotationDetailsProps {
  quotation: QuotationRecord
}

function QuotationDetails({ quotation }: QuotationDetailsProps): JSX.Element {
  const calculation = calculateQuotation(quotation)
  const { customer } = quotation
  const reference = formatQuotationReference(quotation)

  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const deleteMutation = useDeleteQuotation()
  const [isDeleteOpen, setIsDeleteOpen] = useState(false)

  async function handleDelete(): Promise<void> {
    try {
      await deleteMutation.mutateAsync(quotation.id)
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Unable to delete quotation')
      return
    }

    toast.success(`${reference} deleted`)
    await navigate('/quotations', { replace: true })
    // Clear the cached details only after leaving the page, so it never shows "not found".
    queryClient.removeQueries({ queryKey: quotationKeys.detail(quotation.id), exact: true })
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <Link
            to="/quotations"
            aria-label="Back to quotations"
            className={buttonVariants({ variant: 'ghost', size: 'icon' })}
          >
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <div>
            <h1 className="text-2xl font-bold">{reference}</h1>
            <p className="text-sm text-muted-foreground">{quotation.projectName}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="outline">{quotation.status}</Badge>
          <Badge variant={quotation.syncStatus === 'synced' ? 'default' : 'secondary'}>
            {quotation.syncStatus}
          </Badge>
          {/* Base UI Button has no asChild: style the router Link with buttonVariants instead. */}
          <Link
            to={`/quotations/${quotation.id}/edit`}
            className={buttonVariants({ variant: 'outline', className: 'ml-2' })}
          >
            <Pencil className="h-4 w-4" />
            Edit Quotation
          </Link>
          <Button variant="destructive" onClick={() => setIsDeleteOpen(true)}>
            <Trash2 className="h-4 w-4" />
            Delete
          </Button>
        </div>
      </div>

      <DeleteQuotationDialog
        open={isDeleteOpen}
        onOpenChange={setIsDeleteOpen}
        reference={reference}
        customerName={customer.name}
        isDeleting={deleteMutation.isPending}
        onConfirm={() => void handleDelete()}
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Customer</CardTitle>
          </CardHeader>
          <CardContent>
            <dl className="space-y-3">
              <DetailRow label="Name" value={customer.name} />
              <DetailRow label="Phone" value={customer.phone} />
              <DetailRow label="Email" value={customer.email} />
              <DetailRow label="Address" value={customer.address} />
            </dl>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Project</CardTitle>
          </CardHeader>
          <CardContent>
            <dl className="space-y-3">
              <DetailRow label="Project name" value={quotation.projectName} />
              <DetailRow label="Quotation number" value={quotation.quotationNumber} />
              <DetailRow label="Quotation date" value={quotation.quotationDate} />
              <DetailRow label="Valid until" value={quotation.validUntil} />
            </dl>
          </CardContent>
        </Card>
      </div>

      {calculation.sections.map((section, sectionIndex) => {
        const sourceSection = quotation.sections[sectionIndex]

        return (
          <Card key={section.sectionId ?? sectionIndex}>
            <CardHeader>
              <CardTitle>{section.title}</CardTitle>
              <CardDescription>
                {section.items.length} {section.items.length === 1 ? 'item' : 'items'}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Description</TableHead>
                    <TableHead>Unit</TableHead>
                    <TableHead className="text-right">Qty</TableHead>
                    <TableHead className="text-right">Rate</TableHead>
                    <TableHead className="text-right">Amount</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {section.items.map((item, itemIndex) => (
                    <TableRow key={item.itemId ?? itemIndex}>
                      <TableCell className="whitespace-normal">{item.description}</TableCell>
                      <TableCell>{sourceSection?.items[itemIndex]?.unit ?? '—'}</TableCell>
                      <TableCell className="text-right">{item.quantity}</TableCell>
                      <TableCell className="text-right">
                        {formatQuotationCurrency(item.rate)}
                      </TableCell>
                      <TableCell className="text-right font-medium">
                        {formatQuotationCurrency(item.amount)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
                <TableFooter>
                  <TableRow>
                    <TableCell colSpan={4}>Section subtotal</TableCell>
                    <TableCell className="text-right">
                      {formatQuotationCurrency(section.subtotal)}
                    </TableCell>
                  </TableRow>
                </TableFooter>
              </Table>
            </CardContent>
          </Card>
        )
      })}

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Notes &amp; terms</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm">
            <TextBlock label="Notes" text={quotation.notes} />
            <TextBlock label="Terms and conditions" text={quotation.termsAndConditions} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <SummaryRow label="Subtotal" amount={calculation.subtotal} />
            <SummaryRow label="Design fee" amount={calculation.designFee} />
            <SummaryRow label="Taxable amount" amount={calculation.taxableAmount} />
            <SummaryRow label={`GST (${calculation.gstRate}%)`} amount={calculation.gstAmount} />
            <Separator />
            <div className="flex items-center justify-between">
              <span className="font-semibold">Grand total</span>
              <span className="text-xl font-bold">
                {formatQuotationCurrency(calculation.grandTotal)}
              </span>
            </div>
          </CardContent>
        </Card>
      </div>

      <p className="text-xs text-muted-foreground">
        Created {formatDateTime(quotation.createdAt)} · Last updated{' '}
        {formatDateTime(quotation.updatedAt)}
      </p>
    </div>
  )
}

function StatusMessage({ children }: { children: ReactNode }): JSX.Element {
  return <div className="rounded-xl border bg-white p-10 text-center">{children}</div>
}

function DetailRow({ label, value }: { label: string; value: string | undefined }): JSX.Element {
  return (
    <div className="flex justify-between gap-4 text-sm">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="text-right font-medium">{value?.trim() ? value : '—'}</dd>
    </div>
  )
}

function SummaryRow({ label, amount }: { label: string; amount: number }): JSX.Element {
  return (
    <div className="flex justify-between">
      <span className="text-muted-foreground">{label}</span>
      <span>{formatQuotationCurrency(amount)}</span>
    </div>
  )
}

function TextBlock({ label, text }: { label: string; text: string | undefined }): JSX.Element {
  return (
    <div>
      <p className="font-medium">{label}</p>
      <p className="mt-1 whitespace-pre-line text-muted-foreground">
        {text?.trim() ? text : 'None added.'}
      </p>
    </div>
  )
}
