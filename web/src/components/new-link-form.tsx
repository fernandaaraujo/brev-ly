import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { frontendHost } from '@/env'
import { useCreateLink } from '@/hooks/use-links'
import { ApiError } from '@/lib/api'
import {
  type NewLinkFormInput,
  type NewLinkFormOutput,
  newLinkSchema,
} from '@/lib/link-schema'
import { Button } from './ui/button'
import { Input } from './ui/input'

export function NewLinkForm() {
  const createLink = useCreateLink()

  const {
    register,
    handleSubmit,
    reset,
    setError,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<NewLinkFormInput, unknown, NewLinkFormOutput>({
    resolver: zodResolver(newLinkSchema),
    defaultValues: { originalUrl: '', shortUrl: '' },
  })

  const [originalUrl, shortUrl] = watch(['originalUrl', 'shortUrl'])
  const isEmpty = !originalUrl.trim() || !shortUrl.trim()
  const isSaving = isSubmitting || createLink.isPending

  async function handleCreateLink(data: NewLinkFormOutput) {
    try {
      await createLink.mutateAsync(data)
      reset()
    } catch (error) {
      if (error instanceof ApiError && error.status === 409) {
        setError('shortUrl', { message: 'Essa URL encurtada já existe.' })
        return
      }

      toast.error('Erro no cadastro', {
        description: 'Não foi possível salvar o link. Tente novamente.',
      })
    }
  }

  return (
    <section className="flex w-full flex-col gap-5 rounded-lg bg-gray-100 p-6 md:gap-6 md:p-8 lg:max-w-[380px]">
      <h2 className="text-lg font-bold text-gray-600">Novo link</h2>

      <form
        onSubmit={handleSubmit(handleCreateLink)}
        className="flex flex-col gap-5 md:gap-6"
        noValidate
      >
        <div className="flex flex-col gap-4">
          <Input
            label="Link original"
            placeholder="www.exemplo.com.br"
            autoComplete="url"
            inputMode="url"
            error={errors.originalUrl?.message}
            {...register('originalUrl')}
          />

          <Input
            label="Link encurtado"
            prefix={`${frontendHost}/`}
            autoComplete="off"
            autoCapitalize="none"
            spellCheck={false}
            error={errors.shortUrl?.message}
            {...register('shortUrl')}
          />
        </div>

        <Button type="submit" disabled={isEmpty || isSaving}>
          {isSaving ? 'Salvando...' : 'Salvar link'}
        </Button>
      </form>
    </section>
  )
}
