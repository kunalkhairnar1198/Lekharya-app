import type { JSX } from 'react'

import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'

interface DeleteQuotationDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  reference: string
  customerName: string
  isDeleting: boolean
  onConfirm: () => void
}

export function DeleteQuotationDialog({
  open,
  onOpenChange,
  reference,
  customerName,
  isDeleting,
  onConfirm,
}: DeleteQuotationDialogProps): JSX.Element {
  return (
    <Dialog
      open={open}
      // Keep the dialog open while the delete is running.
      onOpenChange={(nextOpen) => {
        if (!isDeleting) onOpenChange(nextOpen)
      }}
    >
      <DialogContent showCloseButton={!isDeleting}>
        <DialogHeader>
          <DialogTitle>Delete quotation?</DialogTitle>
          <DialogDescription>
            {reference} for {customerName} will be permanently deleted from this device. This cannot
            be undone.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose render={<Button variant="outline" disabled={isDeleting} />}>
            Cancel
          </DialogClose>
          <Button variant="destructive" onClick={onConfirm} disabled={isDeleting}>
            {isDeleting ? 'Deleting...' : 'Delete quotation'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
