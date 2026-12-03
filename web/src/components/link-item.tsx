import { CopyIcon } from '@phosphor-icons/react/dist/csr/Copy'
import { TrashIcon } from '@phosphor-icons/react/dist/csr/Trash'
import { Link as RouterLink } from 'react-router'
import { toast } from 'sonner'
import { env, frontendHost } from '@/env'
import { useDeleteLink } from '@/hooks/use-links'
import type { Link } from '@/lib/links-api'
import { IconButton } from './ui/icon-button'

type LinkItemProps = {
  link: Link
}

export function LinkItem({ link }: LinkItemProps) {
  const deleteLink = useDeleteLink()

  const shortLabel = `${frontendHost}/${link.shortUrl}`
  const fullShortUrl = new URL(link.shortUrl, `${env.VITE_FRONTEND_URL}/`).toString()
  const originalLabel = link.originalUrl.replace(/^https?:\/\//, '')

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(fullShortUrl)
      toast.info('Link copiado com sucesso', {
        description: `O link ${link.shortUrl} foi copiado para a área de transferência.`,
      })
    } catch {
      toast.error('Não foi possível copiar o link')
    }
  }

  function handleDelete() {
    const confirmed = window.confirm(
      `Você realmente quer apagar o link ${link.shortUrl}?`
    )
    if (!confirmed) return

    deleteLink.mutate(link.id, {
      onError: () => toast.error('Não foi possível apagar o link'),
    })
  }

  const accessLabel = `${link.accessCount} ${link.accessCount === 1 ? 'acesso' : 'acessos'}`

  return (
    <li className="flex items-center gap-4 border-t border-gray-200 py-3 first:border-t-0 md:gap-5 md:py-4">
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <RouterLink
          to={`/${link.shortUrl}`}
          target="_blank"
          className="truncate text-md font-semibold text-blue-base hover:underline"
        >
          {shortLabel}
        </RouterLink>
        <span className="truncate text-sm text-gray-500" title={link.originalUrl}>
          {originalLabel}
        </span>
      </div>

      <span className="shrink-0 text-sm whitespace-nowrap text-gray-500">
        {accessLabel}
      </span>

      <div className="flex shrink-0 items-center gap-1">
        <IconButton aria-label={`Copiar o link ${link.shortUrl}`} onClick={handleCopy}>
          <CopyIcon className="size-4" />
        </IconButton>
        <IconButton
          aria-label={`Apagar o link ${link.shortUrl}`}
          onClick={handleDelete}
          disabled={deleteLink.isPending}
        >
          <TrashIcon className="size-4" />
        </IconButton>
      </div>
    </li>
  )
}
