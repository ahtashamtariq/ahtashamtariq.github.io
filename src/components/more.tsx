import { ChevronDown } from 'lucide-react'
import type { ReactNode } from 'react'

/** A native expand/collapse block, keyboard accessible without any script. */
export function More({ label, open, children }: { label: string; open?: boolean; children: ReactNode }) {
  return (
    <details open={open} className="group mt-3">
      <summary className="flex w-fit cursor-pointer list-none items-center gap-1 py-1 text-sm font-semibold">
        {label}
        <ChevronDown aria-hidden className="size-4 group-open:rotate-180" />
      </summary>
      <div className="mt-2 text-muted-foreground">{children}</div>
    </details>
  )
}
