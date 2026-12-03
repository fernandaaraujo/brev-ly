import type { ComponentProps } from 'react'
import { cn } from '@/lib/cn'

export function IconButton({ className, ...props }: ComponentProps<'button'>) {
  return (
    <button
      type="button"
      className={cn(
        'inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded border border-transparent bg-gray-200 text-gray-600 transition-colors outline-none',
        'enabled:hover:border-blue-base focus-visible:border-blue-base',
        'disabled:cursor-not-allowed disabled:opacity-50',
        className
      )}
      {...props}
    />
  )
}
