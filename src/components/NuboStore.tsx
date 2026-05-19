'use client'

import Image from 'next/image'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  Bone,
  Check,
  ChevronDown,
  Heart,
  Menu,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  Sparkles,
  Trash2,
  X
} from 'lucide-react'
import { FormEvent, useEffect, useMemo, useState } from 'react'
import clsx from 'clsx'
import { Logo } from './Logo'
import type { BuyerInfo, CartItem, Category, Product, SiteSettings } from '@/lib/types'
import { buildWhatsAppMessage, buildWhatsAppUrl } from '@/lib/whatsapp'
import { cleanHandle, formatCOP } from '@/lib/format'

type StoreProps = {
  configured: boolean
  settings: SiteSettings
  categories: Category[]
  products: Product[]
}

type ToastState = {
  productName: string
  visible: boolean
}

const categoryStyles: Record<string, string> = {
  aqua: 'from-cyan-100 via-white to-cyan-50 text-cyan-800 ring-cyan-200',
  orange: 'from-orange-100 via-white to-orange-50 text-orange-800 ring-orange-200',
  mint: 'from-emerald-100 via-white to-teal-50 text-emerald-800 ring-emerald-200',
  purple: 'from-violet-100 via-white to-purple-50 text-violet-800 ring-violet-200',
  yellow: 'from-amber-100 via-white to-yellow-50 text-amber-800 ring-yellow-200'
}

const floatingStats = [
  { value: '5', label: 'categorías de utilidad' },
  { value: '24/7', label: 'pedidos por WhatsApp' },
  { value: 'CO', label: 'envíos nacionales' }
]

export function NuboStore({ configured, settings, categories, products }: StoreProps) {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [search, setSearch] = useState('')
  const [cart, setCart] = useState<CartItem[]>([])
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [toast, setToast] = useState<ToastState>({ productName: '', visible: false })
  const [buyer, setBuyer] = useState<BuyerInfo>({
    name: '',
    city: settings.baseCity || 'Bogotá',
    address: '',
    phone: ''
  })

  useEffect(() => {
    const saved = window.localStorage.getItem('nubo-cart')
    if (saved) {
      try {
        setCart(JSON.parse(saved))
      } catch {
        window.localStorage.removeItem('nubo-cart')
      }
    }
  }, [])

  useEffect(() => {
    window.localStorage.setItem('nubo-cart', JSON.stringify(cart))
  }, [cart])

  const featuredProducts = products.filter((product) => product.isFeatured).slice(0, 4)
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)
  const cartTotal = cart.reduce((sum, item) => sum + item.product.priceCOP * item.quantity, 0)

  const filteredProducts = useMemo(() => {
    const normalizedSearch = search.toLowerCase().trim()
    return products.filter((product) => {
      const matchesCategory =
        selectedCategory === 'all' || product.categories?.some((category) => category.slug === selectedCategory)
      const matchesSearch =
        !normalizedSearch ||
        [product.name, product.shortDescription, product.description, product.tags?.join(' '), product.categories?.map((category) => category.title).join(' ')]
          .filter(Boolean)
          .join(' ')
          .toLowerCase()
          .includes(normalizedSearch)

      return matchesCategory && matchesSearch
    })
  }, [products, search, selectedCategory])

  const addToCart = (product: Product) => {
    if (product.stockStatus !== 'available') return

    setCart((current) => {
      const existing = current.find((item) => item.product._id === product._id)
      if (existing) {
        return current.map((item) =>
          item.product._id === product._id ? { ...item, quantity: item.quantity + 1 } : item
        )
      }
      return [...current, { product, quantity: 1 }]
    })
    setToast({ productName: product.name, visible: true })
    window.setTimeout(() => setToast((current) => ({ ...current, visible: false })), 2200)
  }

  const updateQuantity = (productId: string, quantity: number) => {
    setCart((current) =>
      current
        .map((item) => (item.product._id === productId ? { ...item, quantity } : item))
        .filter((item) => item.quantity > 0)
    )
  }

  const removeFromCart = (productId: string) => {
    setCart((current) => current.filter((item) => item.product._id !== productId))
  }

  const handleCheckout = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!cart.length) return

    const message = buildWhatsAppMessage(cart, buyer, settings)
    const url = buildWhatsAppUrl(settings.whatsappNumber, message)
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  return (
    <main className="min-h-screen overflow-hidden">
      <div className="fixed inset-x-0 top-0 z-40 border-b border-white/40 bg-white/75 backdrop-blur-2xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <a href="#inicio" className="flex items-center gap-3" aria-label="Ir al inicio de Nubo Pets">
            <Logo logoUrl={settings.logoUrl} className="h-12 w-12 rounded-2xl" priority />
            <div className="leading-tight">
              <p className="text-sm font-black tracking-tight text-nubo-ink sm:text-base">Nubo Pets</p>
              <p className="hidden text-xs font-semibold text-slate-500 sm:block">Juguetes | Accesorios</p>
            </div>
          </a>

          <nav className="hidden items-center gap-8 text-sm font-bold text-slate-700 md:flex">
            <a className="transition hover:text-nubo-aqua" href="#categorias">Categorías</a>
            <a className="transition hover:text-nubo-aqua" href="#catalogo">Catálogo</a>
            <a className="transition hover:text-nubo-aqua" href="#como-comprar">Cómo comprar</a>
            <a className="transition hover:text-nubo-aqua" href="#contacto">Contacto</a>
          </nav>

          <div className="flex items-center gap-2">
            <button
              className="relative rounded-full bg-nubo-ink px-4 py-2 text-sm font-black text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-black"
              onClick={() => setIsCartOpen(true)}
              type="button"
            >
              <span className="hidden sm:inline">Carrito</span>
              <ShoppingBag className="h-5 w-5 sm:hidden" />
              {cartCount > 0 && (
                <span className="absolute -right-2 -top-2 grid h-6 w-6 place-items-center rounded-full bg-nubo-orange text-xs text-white ring-2 ring-white">
                  {cartCount}
                </span>
              )}
            </button>
            <button
              className="grid h-10 w-10 place-items-center rounded-full bg-white text-nubo-ink shadow-soft md:hidden"
              onClick={() => setIsMenuOpen((value) => !value)}
              type="button"
              aria-label="Abrir menú"
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {isMenuOpen && (
            <motion.nav
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden border-t border-slate-100 bg-white px-4 py-3 md:hidden"
            >
              {[
                ['Categorías', '#categorias'],
                ['Catálogo', '#catalogo'],
                ['Cómo comprar', '#como-comprar'],
                ['Contacto', '#contacto']
              ].map(([item, href]) => (
                <a
                  key={item}
                  href={href}
                  onClick={() => setIsMenuOpen(false)}
                  className="block rounded-2xl px-3 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50"
                >
                  {item}
                </a>
              ))}
            </motion.nav>
          )}
        </AnimatePresence>
      </div>

      <section id="inicio" className="relative isolate px-4 pb-16 pt-28 sm:px-6 lg:px-8 lg:pb-24 lg:pt-32">
        <div className="absolute inset-0 -z-10 nubo-grid-bg opacity-50" />
        <motion.div
          aria-hidden="true"
          className="absolute left-1/2 top-24 -z-10 h-72 w-72 -translate-x-1/2 rounded-full bg-nubo-aqua/20 blur-3xl"
          animate={{ scale: [1, 1.14, 1], opacity: [0.55, 0.95, 0.55] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        />

        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_.95fr]">
          <div>
            <motion.div
              initial={{ y: 18, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.55 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-white bg-white/80 px-4 py-2 text-xs font-black uppercase tracking-[0.24em] text-nubo-aquaDark shadow-soft"
            >
              <Sparkles className="h-4 w-4 text-nubo-orange" />
              {settings.announcement || 'Envíos a toda Colombia'}
            </motion.div>

            <motion.h1
              initial={{ y: 28, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.08 }}
              className="max-w-4xl text-5xl font-black leading-[0.95] tracking-[-0.06em] text-nubo-ink sm:text-6xl lg:text-7xl"
            >
              Juguetes que convierten el día de tu perro en una nube feliz.
            </motion.h1>

            <motion.p
              initial={{ y: 22, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.18 }}
              className="mt-6 max-w-2xl text-lg font-medium leading-8 text-slate-600"
            >
              Catálogo disponible por utilidad: ansiedad, mordida, entrenamiento mental, energía y diversión. Agrega al carrito y compra por WhatsApp en segundos.
            </motion.p>

            <motion.div
              initial={{ y: 22, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.28 }}
              className="mt-8 flex flex-col gap-3 sm:flex-row"
            >
              <a
                href="#catalogo"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-nubo-aqua px-7 py-4 text-base font-black text-white shadow-glow transition hover:-translate-y-1 hover:bg-nubo-aquaDark"
              >
                Ver catálogo
                <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" />
              </a>
              <button
                onClick={() => setIsCartOpen(true)}
                type="button"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 text-base font-black text-nubo-ink shadow-soft transition hover:-translate-y-1"
              >
                <ShoppingBag className="h-5 w-5 text-nubo-orange" />
                Abrir carrito
              </button>
            </motion.div>

            <div className="mt-8 grid max-w-xl grid-cols-3 gap-3">
              {floatingStats.map((stat) => (
                <div key={stat.label} className="rounded-3xl border border-white bg-white/80 p-4 text-center shadow-soft backdrop-blur">
                  <p className="text-2xl font-black text-nubo-ink">{stat.value}</p>
                  <p className="mt-1 text-xs font-bold leading-4 text-slate-500">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ scale: 0.94, opacity: 0, rotate: -2 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            transition={{ duration: 0.8, delay: 0.14 }}
            className="relative mx-auto w-full max-w-xl"
          >
            <div className="absolute -left-5 top-10 hidden rounded-[2rem] bg-white/90 p-4 shadow-soft ring-1 ring-black/5 sm:block">
              <p className="text-xs font-black uppercase tracking-[0.2em] text-nubo-orange">Favoritos</p>
              <p className="mt-1 text-sm font-bold text-slate-600">juguetes útiles</p>
            </div>
            <div className="absolute -right-5 bottom-16 hidden rounded-[2rem] bg-nubo-ink p-4 text-white shadow-glow sm:block">
              <p className="text-2xl font-black">☁️</p>
              <p className="text-sm font-bold">Compra por WhatsApp</p>
            </div>

            <div className="relative overflow-hidden rounded-[3rem] border border-white/80 bg-white/85 p-4 shadow-glow backdrop-blur-xl sm:p-6">
              <div className="rounded-[2.5rem] bg-gradient-to-br from-nubo-mint via-white to-orange-50 p-6 sm:p-8">
                <Logo logoUrl={settings.logoUrl} className="mx-auto aspect-square w-44 sm:w-56" priority />
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {(featuredProducts.length ? featuredProducts.slice(0, 2) : products.slice(0, 2)).map((product) => (
                    <div key={product._id} className="rounded-[2rem] bg-white/90 p-3 shadow-soft">
                      <ProductImage product={product} className="h-32 rounded-[1.5rem]" />
                      <p className="mt-3 line-clamp-1 text-sm font-black text-nubo-ink">{product.name}</p>
                      <p className="text-sm font-black text-nubo-orange">{formatCOP(product.priceCOP)}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {!configured && <SetupWarning />}

      <section id="categorias" className="px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="Compra por necesidad"
            title="Cada perro tiene una forma distinta de jugar"
            description="Filtra el catálogo por utilidad y encuentra más rápido el juguete ideal para tu mascota."
          />

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {categories.map((category, index) => (
              <motion.button
                key={category._id}
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                onClick={() => {
                  setSelectedCategory(category.slug)
                  document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth' })
                }}
                className={clsx(
                  'group rounded-[2rem] bg-gradient-to-br p-5 text-left shadow-soft ring-1 transition hover:-translate-y-2',
                  categoryStyles[category.color || 'aqua'] || categoryStyles.aqua
                )}
                type="button"
              >
                <span className="text-4xl">{category.icon || '🐾'}</span>
                <h3 className="mt-5 text-xl font-black tracking-tight">{category.title}</h3>
                <p className="mt-2 text-sm font-semibold leading-6 opacity-75">{category.description}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-black">
                  Ver productos <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </span>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      <section id="catalogo" className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="rounded-[2.5rem] border border-white/80 bg-white/75 p-4 shadow-soft backdrop-blur-xl sm:p-6 lg:p-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <SectionHeader
                eyebrow="Catálogo"
                title="Juguetes para agregar al carrito"
                description="Encuentra el juguete ideal según lo que tu mascota necesita: calma, mordida, energía, entrenamiento mental o pura diversión."
                compact
              />

              <div className="flex flex-col gap-3 sm:flex-row lg:min-w-[520px]">
                <label className="relative flex-1">
                  <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                  <input
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Buscar juguete, utilidad o etiqueta..."
                    className="h-14 w-full rounded-full border border-slate-200 bg-white pl-12 pr-4 text-sm font-bold text-nubo-ink outline-none transition focus:border-nubo-aqua focus:ring-4 focus:ring-nubo-aqua/10"
                  />
                </label>
                <label className="relative sm:w-64">
                  <select
                    value={selectedCategory}
                    onChange={(event) => setSelectedCategory(event.target.value)}
                    className="h-14 w-full appearance-none rounded-full border border-slate-200 bg-white px-5 pr-12 text-sm font-black text-nubo-ink outline-none transition focus:border-nubo-aqua focus:ring-4 focus:ring-nubo-aqua/10"
                  >
                    <option value="all">Todas las categorías</option>
                    {categories.map((category) => (
                      <option value={category.slug} key={category._id}>
                        {category.title}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                </label>
              </div>
            </div>

            {products.length === 0 ? (
              <EmptyCatalog configured={configured} />
            ) : (
              <motion.div layout className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                <AnimatePresence mode="popLayout">
                  {filteredProducts.map((product) => (
                    <ProductCard key={product._id} product={product} onAdd={addToCart} />
                  ))}
                </AnimatePresence>
              </motion.div>
            )}

            {products.length > 0 && filteredProducts.length === 0 && (
              <div className="mt-8 rounded-[2rem] bg-slate-50 p-8 text-center">
                <p className="text-lg font-black text-nubo-ink">No encontramos productos con ese filtro.</p>
                <p className="mt-2 text-sm font-semibold text-slate-500">Prueba otra categoría o limpia la búsqueda.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      <section id="como-comprar" className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="Flujo simple"
            title="Comprar en Nubo Pets toma menos de un minuto"
            description="Elige los juguetes favoritos de tu mascota, completa tus datos y finaliza tu pedido fácilmente por WhatsApp."
          />

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {[
              ['1', 'Explora por utilidad', 'Ansiedad, mordida, entrenamiento mental, energía o diversión.'],
              ['2', 'Arma tu carrito', 'Agrega productos, cambia cantidades y revisa el total aproximado.'],
              ['3', 'Envía por WhatsApp', 'El mensaje incluye carrito, ciudad, dirección, nombre y contacto.']
            ].map(([number, title, description]) => (
              <motion.div
                key={number}
                initial={{ y: 24, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                className="rounded-[2rem] border border-white/80 bg-white p-6 shadow-soft"
              >
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-nubo-aqua text-xl font-black text-white shadow-glow">
                  {number}
                </div>
                <h3 className="mt-5 text-xl font-black text-nubo-ink">{title}</h3>
                <p className="mt-3 text-sm font-semibold leading-6 text-slate-500">{description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <footer id="contacto" className="px-4 pb-10 pt-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-nubo-ink p-6 text-white shadow-glow sm:p-8 lg:p-10">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
              <Logo logoUrl={settings.logoUrl} className="h-20 w-20 rounded-[1.75rem]" />
              <div>
                <p className="text-3xl font-black tracking-tight">Nubo Pets</p>
                <p className="mt-2 max-w-2xl text-sm font-semibold leading-6 text-white/70">
                  {settings.freeShippingText || 'Despachamos desde Bogotá a toda Colombia'}.
                  Síguenos como @{cleanHandle(settings.instagramHandle)} en Instagram y TikTok.
                </p>
              </div>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href={`https://instagram.com/${cleanHandle(settings.instagramHandle)}`}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-white/10 px-5 py-3 text-center text-sm font-black transition hover:bg-white/20"
              >
                Instagram
              </a>
              <a
                href={`https://www.tiktok.com/@${cleanHandle(settings.tiktokHandle)}`}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-white/10 px-5 py-3 text-center text-sm font-black transition hover:bg-white/20"
              >
                TikTok
              </a>
              <button
                onClick={() => setIsCartOpen(true)}
                type="button"
                className="rounded-full bg-nubo-orange px-5 py-3 text-center text-sm font-black text-white transition hover:bg-nubo-coral"
              >
                Comprar ahora
              </button>
            </div>
          </div>
        </div>
      </footer>

      <CartDrawer
        open={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        total={cartTotal}
        buyer={buyer}
        settings={settings}
        onBuyerChange={setBuyer}
        onQuantityChange={updateQuantity}
        onRemove={removeFromCart}
        onCheckout={handleCheckout}
      />

      <AnimatePresence>
        {toast.visible && (
          <motion.div
            initial={{ y: 24, opacity: 0, scale: 0.96 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 24, opacity: 0, scale: 0.96 }}
            className="fixed bottom-5 left-1/2 z-50 w-[calc(100%-2rem)] max-w-md -translate-x-1/2 rounded-3xl bg-nubo-ink p-4 text-white shadow-glow"
          >
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-2xl bg-nubo-aqua">
                <Check className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-black">Agregado al carrito</p>
                <p className="line-clamp-1 text-xs font-semibold text-white/70">{toast.productName}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  )
}

function SectionHeader({ eyebrow, title, description, compact = false }: { eyebrow: string; title: string; description: string; compact?: boolean }) {
  return (
    <div className={clsx(!compact && 'mx-auto max-w-3xl text-center')}>
      <p className="text-sm font-black uppercase tracking-[0.24em] text-nubo-orange">{eyebrow}</p>
      <h2 className={clsx('mt-3 font-black tracking-[-0.045em] text-nubo-ink', compact ? 'text-3xl sm:text-4xl' : 'text-4xl sm:text-5xl')}>
        {title}
      </h2>
      <p className="mt-4 text-base font-medium leading-7 text-slate-600">{description}</p>
    </div>
  )
}

function ProductCard({ product, onAdd }: { product: Product; onAdd: (product: Product) => void }) {
  const disabled = product.stockStatus !== 'available'

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 16 }}
      whileHover={{ y: -8 }}
      className="group overflow-hidden rounded-[2rem] border border-slate-100 bg-white p-3 shadow-soft transition"
    >
      <div className="relative">
        <ProductImage product={product} className="h-60 rounded-[1.55rem]" />
        <div className="absolute left-3 top-3 flex flex-wrap gap-2">
          {product.tags?.slice(0, 2).map((tag) => (
            <span key={tag} className="rounded-full bg-white/90 px-3 py-1 text-xs font-black text-nubo-ink shadow-soft backdrop-blur">
              {tag}
            </span>
          ))}
        </div>
        {disabled && (
          <span className="absolute bottom-3 left-3 rounded-full bg-nubo-ink px-3 py-1 text-xs font-black text-white">
            {product.stockStatus === 'sold_out' ? 'Agotado' : 'Próximamente'}
          </span>
        )}
      </div>

      <div className="p-3">
        <div className="flex flex-wrap gap-2">
          {product.categories?.map((category) => (
            <span key={category._id} className="rounded-full bg-nubo-mint px-3 py-1 text-xs font-black text-nubo-aquaDark">
              {category.icon} {category.title}
            </span>
          ))}
        </div>
        <h3 className="mt-4 line-clamp-2 text-xl font-black tracking-tight text-nubo-ink">{product.name}</h3>
        <p className="mt-2 line-clamp-2 min-h-[3rem] text-sm font-semibold leading-6 text-slate-500">{product.shortDescription}</p>
        {product.recommendedFor && (
          <p className="mt-3 rounded-2xl bg-orange-50 px-3 py-2 text-xs font-bold leading-5 text-orange-800">
            Recomendado para: {product.recommendedFor}
          </p>
        )}
        <div className="mt-5 flex items-end justify-between gap-3">
          <div>
            {product.compareAtPriceCOP ? (
              <p className="text-xs font-bold text-slate-400 line-through">{formatCOP(product.compareAtPriceCOP)}</p>
            ) : null}
            <p className="text-2xl font-black text-nubo-ink">{formatCOP(product.priceCOP)}</p>
          </div>
          <button
            onClick={() => onAdd(product)}
            type="button"
            disabled={disabled}
            className={clsx(
              'grid h-12 w-12 place-items-center rounded-full text-white shadow-soft transition',
              disabled ? 'cursor-not-allowed bg-slate-300' : 'bg-nubo-aqua hover:scale-110 hover:bg-nubo-aquaDark'
            )}
            aria-label={`Agregar ${product.name} al carrito`}
          >
            <Plus className="h-6 w-6" />
          </button>
        </div>
      </div>
    </motion.article>
  )
}

function ProductImage({ product, className }: { product: Product; className?: string }) {
  return (
    <div className={clsx('relative overflow-hidden bg-gradient-to-br from-nubo-mint via-white to-orange-50', className)}>
      {product.imageUrl ? (
        <Image
          src={product.imageUrl}
          alt={product.imageAlt || product.name}
          fill
          sizes="(max-width: 768px) 100vw, 320px"
          className="object-cover transition duration-700 group-hover:scale-105"
        />
      ) : (
        <div className="grid h-full w-full place-items-center text-5xl">
          <Bone className="h-16 w-16 text-nubo-aqua" />
        </div>
      )}
    </div>
  )
}

function CartDrawer({
  open,
  onClose,
  cart,
  total,
  buyer,
  settings,
  onBuyerChange,
  onQuantityChange,
  onRemove,
  onCheckout
}: {
  open: boolean
  onClose: () => void
  cart: CartItem[]
  total: number
  buyer: BuyerInfo
  settings: SiteSettings
  onBuyerChange: (buyer: BuyerInfo) => void
  onQuantityChange: (productId: string, quantity: number) => void
  onRemove: (productId: string) => void
  onCheckout: (event: FormEvent<HTMLFormElement>) => void
}) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-nubo-ink/40 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 260, damping: 30 }}
            className="fixed inset-y-0 right-0 z-50 flex w-full max-w-xl flex-col bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-100 p-5">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.2em] text-nubo-orange">Checkout WhatsApp</p>
                <h2 className="text-2xl font-black text-nubo-ink">Tu carrito</h2>
              </div>
              <button className="grid h-11 w-11 place-items-center rounded-full bg-slate-100" onClick={onClose} type="button">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5">
              {cart.length === 0 ? (
                <div className="grid h-full place-items-center rounded-[2rem] bg-slate-50 p-8 text-center">
                  <div>
                    <ShoppingBag className="mx-auto h-14 w-14 text-nubo-aqua" />
                    <p className="mt-4 text-xl font-black text-nubo-ink">Tu carrito está vacío</p>
                    <p className="mt-2 text-sm font-semibold text-slate-500">Agrega productos del catálogo para armar el mensaje de WhatsApp.</p>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  {cart.map((item) => (
                    <div key={item.product._id} className="flex gap-4 rounded-[1.5rem] border border-slate-100 bg-white p-3 shadow-soft">
                      <ProductImage product={item.product} className="h-24 w-24 shrink-0 rounded-2xl" />
                      <div className="min-w-0 flex-1">
                        <p className="line-clamp-2 text-sm font-black text-nubo-ink">{item.product.name}</p>
                        <p className="mt-1 text-sm font-black text-nubo-orange">{formatCOP(item.product.priceCOP)}</p>
                        <div className="mt-3 flex items-center justify-between gap-3">
                          <div className="flex items-center rounded-full bg-slate-100 p-1">
                            <button
                              onClick={() => onQuantityChange(item.product._id, item.quantity - 1)}
                              className="grid h-8 w-8 place-items-center rounded-full bg-white"
                              type="button"
                            >
                              <Minus className="h-4 w-4" />
                            </button>
                            <span className="w-10 text-center text-sm font-black">{item.quantity}</span>
                            <button
                              onClick={() => onQuantityChange(item.product._id, item.quantity + 1)}
                              className="grid h-8 w-8 place-items-center rounded-full bg-white"
                              type="button"
                            >
                              <Plus className="h-4 w-4" />
                            </button>
                          </div>
                          <button
                            onClick={() => onRemove(item.product._id)}
                            type="button"
                            className="grid h-9 w-9 place-items-center rounded-full bg-red-50 text-red-500"
                            aria-label="Quitar producto"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <form onSubmit={onCheckout} className="border-t border-slate-100 bg-white p-5">
              <div className="mb-4 rounded-[1.5rem] bg-nubo-ink p-4 text-white">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-white/70">Total aproximado</span>
                  <span className="text-2xl font-black">{formatCOP(total)}</span>
                </div>
                <p className="mt-1 text-xs font-semibold text-white/50">El valor final se confirma por WhatsApp con disponibilidad y envío.</p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <TextInput label="Nombre" value={buyer.name} onChange={(value) => onBuyerChange({ ...buyer, name: value })} required />
                <TextInput label="Ciudad" value={buyer.city} onChange={(value) => onBuyerChange({ ...buyer, city: value })} required />
                <TextInput label="Dirección" value={buyer.address} onChange={(value) => onBuyerChange({ ...buyer, address: value })} required />
                <TextInput label="Número de contacto" value={buyer.phone} onChange={(value) => onBuyerChange({ ...buyer, phone: value })} required />
              </div>

              <button
                type="submit"
                disabled={cart.length === 0}
                className="mt-4 flex h-14 w-full items-center justify-center gap-2 rounded-full bg-nubo-aqua text-base font-black text-white shadow-glow transition hover:-translate-y-0.5 hover:bg-nubo-aquaDark disabled:cursor-not-allowed disabled:bg-slate-300"
              >
                Comprar por WhatsApp
                <Heart className="h-5 w-5 fill-white" />
              </button>
              <p className="mt-3 text-center text-xs font-semibold text-slate-400">WhatsApp actual: {settings.whatsappNumber}</p>
            </form>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}

function TextInput({ label, value, onChange, required = false }: { label: string; value: string; onChange: (value: string) => void; required?: boolean }) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs font-black uppercase tracking-[0.12em] text-slate-400">{label}</span>
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        required={required}
        className="h-12 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 text-sm font-bold text-nubo-ink outline-none transition focus:border-nubo-aqua focus:bg-white focus:ring-4 focus:ring-nubo-aqua/10"
      />
    </label>
  )
}

function SetupWarning() {
  return (
    <section className="px-4 py-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl rounded-[2rem] border border-amber-200 bg-amber-50 p-5 text-amber-950 shadow-soft">
        <p className="font-black">Falta conectar Sanity CMS</p>
        <p className="mt-1 text-sm font-semibold leading-6">
          La tienda está lista, pero todavía no tiene variables de Sanity configuradas. Sigue el README, crea el proyecto en Sanity, ejecuta el seed y el catálogo aparecerá desde el CMS real.
        </p>
      </div>
    </section>
  )
}

function EmptyCatalog({ configured }: { configured: boolean }) {
  return (
    <div className="mt-8 rounded-[2rem] bg-slate-50 p-8 text-center">
      <ShoppingBag className="mx-auto h-14 w-14 text-nubo-aqua" />
      <p className="mt-4 text-xl font-black text-nubo-ink">{configured ? 'Aún no hay productos publicados' : 'Conecta Sanity para ver el catálogo'}</p>
      <p className="mt-2 text-sm font-semibold leading-6 text-slate-500">
        {configured
          ? 'Crea productos desde /studio o ejecuta npm run seed:sanity para cargar juguetes de prueba reales en el CMS.'
          : 'El catálogo no está hardcodeado: se muestra únicamente cuando viene desde el CMS.'}
      </p>
    </div>
  )
}
