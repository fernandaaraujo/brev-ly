import {
  type InfiniteData,
  useInfiniteQuery,
  useMutation,
  useQueryClient,
} from '@tanstack/react-query'
import {
  createLink,
  deleteLink,
  exportLinks,
  type LinksPage,
  listLinks,
} from '@/lib/links-api'

export const linksQueryKey = ['links'] as const

export function useLinks() {
  return useInfiniteQuery({
    queryKey: linksQueryKey,
    queryFn: ({ pageParam }) => listLinks(pageParam),
    initialPageParam: undefined as string | undefined,
    getNextPageParam: lastPage => lastPage.nextCursor ?? undefined,
  })
}

export function useCreateLink() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createLink,
    onSuccess: newLink => {
      // Show the new link at the top right away, then sync with the API, an application programming interface.
      queryClient.setQueryData<InfiniteData<LinksPage>>(linksQueryKey, data => {
        if (!data) return data
        const [firstPage, ...rest] = data.pages
        return {
          ...data,
          pages: [{ ...firstPage, links: [newLink, ...firstPage.links] }, ...rest],
        }
      })
      queryClient.invalidateQueries({ queryKey: linksQueryKey })
    },
  })
}

export function useDeleteLink() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: deleteLink,
    onSuccess: (_, id) => {
      queryClient.setQueryData<InfiniteData<LinksPage>>(linksQueryKey, data => {
        if (!data) return data
        return {
          ...data,
          pages: data.pages.map(page => ({
            ...page,
            links: page.links.filter(link => link.id !== id),
          })),
        }
      })
    },
  })
}

export function useExportLinks() {
  return useMutation({ mutationFn: exportLinks })
}
