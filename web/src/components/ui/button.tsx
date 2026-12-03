import type { ComponentProps } from 'react'
import { cn } from '@/lib/cn'

type ButtonProps = ComponentProps<'button'> & {
  variant?: 'primary' | 'secondary'
}

export function Button({ variant = 'primary', className, ...props }: ButtonProps) {
  return (
    <button
      type="button"
      className={cn(
        'inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-lg font-semibold transition-colors outline-none',
        'focus-visible:ring-2 focus-visible:ring-blue-base focus-visible:ring-offset-2',
        'disabled:cursor-not-allowed disabled:opacity-50',
        variant === 'primary' &&
          'h-12 w-full bg-blue-base px-5 text-md text-white enabled:hover:bg-blue-dark',
        variant === 'secondary' &&
          'h-8 border border-transparent bg-gray-200 px-2 text-sm text-gray-500 enabled:hover:border-blue-base',
        className
      )}
      {...props}
    />
  )
}
