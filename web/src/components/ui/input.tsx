import { WarningIcon } from '@phosphor-icons/react/dist/csr/Warning'
import { type ComponentProps, useId } from 'react'
import { cn } from '@/lib/cn'

type InputProps = ComponentProps<'input'> & {
  label: string
  prefix?: string
  error?: string
}

export function Input({ label, prefix, error, className, id, ...props }: InputProps) {
  const generatedId = useId()
  const inputId = id ?? generatedId
  const errorId = `${inputId}-error`

  return (
    <div className="group flex flex-col gap-2">
      <label
        htmlFor={inputId}
        className={cn(
          'text-xs text-gray-500 uppercase transition-colors group-focus-within:font-bold group-focus-within:text-blue-base',
          error && 'font-bold text-danger group-focus-within:text-danger'
        )}
      >
        {label}
      </label>

      <div
        className={cn(
          'flex h-12 items-center rounded-lg border border-gray-300 px-4 text-md transition-colors',
          'focus-within:border-[1.5px] focus-within:border-blue-base',
          error && 'border-[1.5px] border-danger focus-within:border-danger'
        )}
      >
        {prefix && <span className="text-gray-400 select-none">{prefix}</span>}
        <input
          id={inputId}
          aria-invalid={!!error}
          aria-describedby={error ? errorId : undefined}
          className={cn(
            'h-full w-full min-w-0 bg-transparent text-gray-600 caret-blue-base outline-none placeholder:text-gray-400',
            className
          )}
          {...props}
        />
      </div>

      {error && (
        <p id={errorId} className="flex items-center gap-2 text-sm text-gray-500">
          <WarningIcon className="size-4 shrink-0 text-danger" />
          {error}
        </p>
      )}
    </div>
  )
}
