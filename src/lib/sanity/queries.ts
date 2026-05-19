import type { Category, Product, SiteSettings } from '../types'
import { safeFetch } from './client'
import { sanityConfigured } from './env'

const categoryFields = `
  _id,
  title,
  "slug": slug.current,
  description,
  icon,
  color,
  order
`

const settingsQuery = `*[_type == "siteSettings"][0]{
  storeName,
  "logoUrl": logo.asset->url,
  whatsappNumber,
  instagramHandle,
  tiktokHandle,
  baseCity,
  announcement,
  freeShippingText,
  seoTitle,
  seoDescription
}`

const categoriesQuery = `*[_type == "category" && isActive == true] | order(order asc, title asc){${categoryFields}}`

const productsQuery = `*[_type == "product" && isActive == true] | order(isFeatured desc, _createdAt desc){
  _id,
  name,
  "slug": slug.current,
  shortDescription,
  description,
  priceCOP,
  compareAtPriceCOP,
  stockStatus,
  isFeatured,
  tags,
  recommendedFor,
  sizeGuide,
  careInstructions,
  "imageUrl": images[0].asset->url,
  "imageAlt": images[0].alt,
  categories[]->{${categoryFields}}
}`

export async function getStoreData() {
  const fallbackSettings: SiteSettings = {
    storeName: process.env.NEXT_PUBLIC_STORE_NAME || 'Nubo Pets',
    whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '573054093993',
    instagramHandle: process.env.NEXT_PUBLIC_INSTAGRAM_HANDLE || 'nubopets',
    tiktokHandle: process.env.NEXT_PUBLIC_TIKTOK_HANDLE || 'nubopets',
    baseCity: process.env.NEXT_PUBLIC_BASE_CITY || 'Bogotá',
    announcement: 'Envíos a toda Colombia | Compra fácil por WhatsApp',
    freeShippingText: 'Despachamos desde Bogotá a toda Colombia'
  }

  const [settings, categories, products] = await Promise.all([
    safeFetch<SiteSettings>(settingsQuery),
    safeFetch<Category[]>(categoriesQuery),
    safeFetch<Product[]>(productsQuery)
  ])

  return {
    configured: sanityConfigured,
    settings: { ...fallbackSettings, ...(settings || {}) },
    categories: categories || [],
    products: products || []
  }
}
