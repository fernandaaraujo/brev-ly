import { cn } from '@/lib/cn'

export function LogoIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={cn('size-12 text-blue-base', className)}
    >
      <circle cx="18" cy="24" r="12" stroke="currentColor" strokeWidth="5" />
      <circle cx="30" cy="24" r="12" stroke="currentColor" strokeWidth="5" />
    </svg>
  )
}

export function Logo({ className }: { className?: string }) {
  return (
    <span
      className={cn('inline-flex items-center gap-1.5 text-blue-base', className)}
      aria-label="brev.ly"
    >
      <LogoIcon className="size-7" />
      <span className="text-xl font-bold tracking-tight">brev.ly</span>
    </span>
  )
}
