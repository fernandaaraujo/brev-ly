import { describe, expect, it, vi } from 'vitest'
import * as upload from '@/infra/storage/upload-file-to-storage'
import { makeLink } from '@/test/make-link'
import { exportLinks } from './export-links'

describe('export links', () => {
  it('should stream every link into a CSV and upload it', async () => {
    const uploadStub = vi
      .spyOn(upload, 'uploadFileToStorage')
      .mockImplementationOnce(async () => ({
        key: 'downloads/report.csv',
        url: 'https://example.com/downloads/report.csv',
      }))

    const link = await makeLink({ shortUrl: `export-${Date.now()}` })

    const result = await exportLinks()

    const generatedCsvStream = uploadStub.mock.calls[0][0].contentStream
    const csv = await new Promise<string>((resolve, reject) => {
      const chunks: Buffer[] = []
      generatedCsvStream.on('data', (chunk: Buffer) => chunks.push(chunk))
      generatedCsvStream.on('end', () => resolve(Buffer.concat(chunks).toString()))
      generatedCsvStream.on('error', reject)
    })

    const [header, ...rows] = csv.trim().split('\n')

    expect(result.right?.reportUrl).toBe('https://example.com/downloads/report.csv')
    expect(header).toBe('URL original,URL encurtada,Contagem de acessos,Data de criação')
    expect(rows).toContainEqual(
      `${link.originalUrl},${link.shortUrl},0,${link.createdAt.toISOString()}`
    )
  })
})
