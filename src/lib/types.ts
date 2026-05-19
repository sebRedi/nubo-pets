export type CategoryColor = 'aqua' | 'orange' | 'mint' | 'purple' | 'yellow'

export type Category = {
  _id: string
  title: string
  slug: string
  description?: string
  icon?: string
  color?: CategoryColor
  order?: number
}

export type Product = {
  _id: string
  name: string
  slug: string
  shortDescription: string
  description?: string
  priceCOP: number
  compareAtPriceCOP?: number
  stockStatus: 'available' | 'sold_out' | 'coming_soon'
  isFeatured?: boolean
  tags?: string[]
  recommendedFor?: string
  sizeGuide?: string
  careInstructions?: string
  categories: Category[]
  imageUrl?: string
  imageAlt?: string
}

export type SiteSettings = {
  storeName: string
  logoUrl?: string
  whatsappNumber: string
  instagramHandle: string
  tiktokHandle: string
  baseCity: string
  announcement?: string
  freeShippingText?: string
  seoTitle?: string
  seoDescription?: string
}

export type CartItem = {
  product: Product
  quantity: number
}

export type BuyerInfo = {
  name: string
  city: string
  address: string
  phone: string
}
