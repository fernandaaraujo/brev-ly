import { useQuery } from '@tanstack/react-query'
import { useEffect, useRef } from 'react'
import { useParams } from 'react-router'
import { MessageCard } from '@/components/message-card'
import { LogoIcon } from '@/components/ui/logo'
import { ApiError } from '@/lib/api'
import { getLinkByShortUrl, incrementLinkAccess } from '@/lib/links-api'
import { NotFoundPage } from './not-found'

export function RedirectPage() {
  const { shortUrl = '' } = useParams()
  const hasRedirected = useRef(false)

  const { data: link, error } = useQuery({
    queryKey: ['link', shortUrl],
    queryFn: () => getLinkByShortUrl(shortUrl),
    retry: (failureCount, err) =>
      !(err instanceof ApiError && err.status === 404) && failureCount < 2,
    staleTime: Number.POSITIVE_INFINITY,
  })

  useEffect(() => {
    // Guard against double execution (React StrictMode / re-renders) so each visit counts exactly one access.
    if (!link || hasRedirected.current) return
    hasRedirected.current = true

    incrementLinkAccess(link.id)
      .catch(() => undefined)
      .finally(() => window.location.replace(link.originalUrl))
  }, [link])

  if (error) {
    return <NotFoundPage />
  }

  return (
    <MessageCard>
      <LogoIcon />
      <h1 className="text-xl font-bold text-gray-600">Redirecionando...</h1>
      <p className="text-md font-semibold text-gray-500">
        O link será aberto automaticamente em alguns instantes.
        <br />
        Não foi redirecionado?{' '}
        {link ? (
          <a href={link.originalUrl} className="text-blue-base underline">
            Acesse aqui
          </a>
        ) : (
          <span className="text-blue-base">Acesse aqui</span>
        )}
      </p>
    </MessageCard>
  )
}
