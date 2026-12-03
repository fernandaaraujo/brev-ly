import { DownloadSimpleIcon } from '@phosphor-icons/react/dist/csr/DownloadSimple'
import { LinkIcon } from '@phosphor-icons/react/dist/csr/Link'
import { SpinnerIcon } from '@phosphor-icons/react/dist/csr/Spinner'
import { useEffect, useRef } from 'react'
import { toast } from 'sonner'
import { useExportLinks, useLinks } from '@/hooks/use-links'
import { LinkItem } from './link-item'
import { Button } from './ui/button'

function downloadFile(url: string) {
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = ''
  anchor.target = '_blank'
  anchor.rel = 'noopener'
  document.body.appendChild(anchor)
  anchor.click()
  anchor.remove()
}

export function LinksList() {
  const {
    data,
    isLoading,
    isError,
    isFetching,
    hasNextPage,
    fetchNextPage,
    isFetchingNextPage,
    refetch,
  } = useLinks()
  const exportLinks = useExportLinks()
  const sentinelRef = useRef<HTMLDivElement>(null)

  const links = data?.pages.flatMap(page => page.links) ?? []
  const isEmpty = !isLoading && !isError && links.length === 0

  // Infinite scroll: fetch the next page when the sentinel becomes visible.
  useEffect(() => {
    const sentinel = sentinelRef.current
    if (!sentinel || !hasNextPage) return

    const observer = new IntersectionObserver(entries => {
      if (entries[0]?.isIntersecting && !isFetchingNextPage) {
        fetchNextPage()
      }
    })
    observer.observe(sentinel)

    return () => observer.disconnect()
  }, [hasNextPage, isFetchingNextPage, fetchNextPage])

  function handleExport() {
    exportLinks.mutate(undefined, {
      onSuccess: ({ reportUrl }) => downloadFile(reportUrl),
      onError: () =>
        toast.error('Não foi possível gerar o CSV', {
          description: 'Tente novamente em alguns instantes.',
        }),
    })
  }

  return (
    <section className="relative flex w-full flex-col gap-4 overflow-hidden rounded-lg bg-gray-100 p-6 md:gap-5 md:p-8 lg:max-h-[calc(100dvh-14rem)]">
      {isFetching && (
        <div
          className="absolute inset-x-0 top-0 h-1 overflow-hidden bg-gray-200"
          role="progressbar"
          aria-label="Carregando links"
        >
          <div className="h-full w-2/5 animate-loading-bar bg-blue-base" />
        </div>
      )}

      <header className="flex items-center justify-between gap-4">
        <h2 className="text-lg font-bold text-gray-600">Meus links</h2>

        <Button
          variant="secondary"
          onClick={handleExport}
          disabled={links.length === 0 || exportLinks.isPending}
        >
          {exportLinks.isPending ? (
            <SpinnerIcon className="size-4 animate-spin" />
          ) : (
            <DownloadSimpleIcon className="size-4" />
          )}
          Baixar CSV
        </Button>
      </header>

      <div className="scrollbar-thin -mr-3 min-h-0 flex-1 overflow-y-auto border-t border-gray-200 pr-3">
        {isLoading && (
          <div className="flex flex-col items-center gap-3 py-6 text-gray-400">
            <SpinnerIcon className="size-8 animate-spin" />
            <span className="text-xs uppercase">Carregando links...</span>
          </div>
        )}

        {isError && (
          <div className="flex flex-col items-center gap-3 py-6 text-center">
            <span className="text-xs text-gray-500 uppercase">
              Não foi possível carregar os links
            </span>
            <Button variant="secondary" onClick={() => refetch()}>
              Tentar novamente
            </Button>
          </div>
        )}

        {isEmpty && (
          <div className="flex flex-col items-center gap-3 py-6 text-gray-400">
            <LinkIcon className="size-8" />
            <span className="text-xs text-gray-500 uppercase">
              Ainda não existem links cadastrados
            </span>
          </div>
        )}

        {links.length > 0 && (
          <ul>
            {links.map(link => (
              <LinkItem key={link.id} link={link} />
            ))}
          </ul>
        )}

        <div ref={sentinelRef} />

        {isFetchingNextPage && (
          <div className="flex justify-center py-3 text-gray-400">
            <SpinnerIcon className="size-5 animate-spin" />
          </div>
        )}
      </div>
    </section>
  )
}
