import { createClient } from 'next-sanity'
import { apiVersion, dataset, projectId, sanityConfigured } from './env'

export const client = createClient({
  projectId: projectId || 'missing-project-id',
  dataset,
  apiVersion,
  useCdn: true,
  perspective: 'published'
})

export async function safeFetch<T>(query: string, params: Record<string, unknown> = {}): Promise<T | null> {
  if (!sanityConfigured) return null

  try {
    return await client.fetch<T>(query, params, { next: { revalidate: 60 } })
  } catch (error) {
    console.error('Sanity fetch error:', error)
    return null
  }
}
