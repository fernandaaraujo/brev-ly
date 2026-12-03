import { api } from './api'

export type Link = {
  id: string
  originalUrl: string
  shortUrl: string
  accessCount: number
  createdAt: string
}

export type LinksPage = {
  links: Link[]
  nextCursor: string | null
}

export function listLinks(cursor?: string) {
  const params = new URLSearchParams({ pageSize: '20' })
  if (cursor) params.set('cursor', cursor)

  return api<LinksPage>(`/links?${params}`)
}

export function createLink(data: { originalUrl: string; shortUrl: string }) {
  return api<Link>('/links', { method: 'POST', body: JSON.stringify(data) })
}

export function deleteLink(id: string) {
  return api<void>(`/links/${id}`, { method: 'DELETE' })
}

export function getLinkByShortUrl(shortUrl: string) {
  return api<Link>(`/links/${encodeURIComponent(shortUrl)}`)
}

export function incrementLinkAccess(id: string) {
  return api<{ accessCount: number }>(`/links/${id}/access`, { method: 'PATCH' })
}

export function exportLinks() {
  return api<{ reportUrl: string }>('/links/exports', { method: 'POST' })
}
