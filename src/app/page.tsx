import { NuboStore } from '@/components/NuboStore'
import { getStoreData } from '@/lib/sanity/queries'

export const revalidate = 60

export default async function Home() {
  const data = await getStoreData()

  return <NuboStore {...data} />
}
