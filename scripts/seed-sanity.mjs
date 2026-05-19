import { createClient } from '@sanity/client'
import dotenv from 'dotenv'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

dotenv.config({ path: '.env.local' })
dotenv.config()

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const root = path.resolve(__dirname, '..')

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production'
const token = process.env.SANITY_API_WRITE_TOKEN
const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2025-01-01'

if (!projectId || !token) {
  console.error('\nFaltan variables de entorno. Revisa .env.local:')
  console.error('NEXT_PUBLIC_SANITY_PROJECT_ID=tu_project_id')
  console.error('SANITY_API_WRITE_TOKEN=tu_token_con_permiso_de_escritura\n')
  process.exit(1)
}

const client = createClient({ projectId, dataset, token, apiVersion, useCdn: false })

async function uploadImage(relativePath, title) {
  const filePath = path.join(root, relativePath)
  if (!fs.existsSync(filePath)) throw new Error(`No existe el archivo ${filePath}`)
  const asset = await client.assets.upload('image', fs.createReadStream(filePath), {
    filename: path.basename(filePath),
    title
  })
  return {
    _type: 'image',
    asset: { _type: 'reference', _ref: asset._id },
    alt: title
  }
}

const categories = [
  {
    _id: 'category-ansiedad',
    _type: 'category',
    title: 'Ansiedad',
    slug: { _type: 'slug', current: 'ansiedad' },
    description: 'Juguetes para entretener, relajar y acompañar en momentos de soledad.',
    icon: '☁️',
    color: 'aqua',
    order: 1,
    isActive: true
  },
  {
    _id: 'category-mordida',
    _type: 'category',
    title: 'Mordida',
    slug: { _type: 'slug', current: 'mordida' },
    description: 'Texturas y formas pensadas para perros que aman morder.',
    icon: '🦷',
    color: 'orange',
    order: 2,
    isActive: true
  },
  {
    _id: 'category-entrenamiento-mental',
    _type: 'category',
    title: 'Entrenamiento mental',
    slug: { _type: 'slug', current: 'entrenamiento-mental' },
    description: 'Retos interactivos para estimular el olfato y la inteligencia.',
    icon: '🧠',
    color: 'purple',
    order: 3,
    isActive: true
  },
  {
    _id: 'category-energia',
    _type: 'category',
    title: 'Energía',
    slug: { _type: 'slug', current: 'energia' },
    description: 'Juguetes para correr, perseguir, saltar y quemar energía.',
    icon: '⚡',
    color: 'yellow',
    order: 4,
    isActive: true
  },
  {
    _id: 'category-diversion',
    _type: 'category',
    title: 'Diversión',
    slug: { _type: 'slug', current: 'diversion' },
    description: 'Productos lindos y entretenidos para compartir más momentos juntos.',
    icon: '🐾',
    color: 'mint',
    order: 5,
    isActive: true
  }
]

function ref(id) {
  return { _type: 'reference', _ref: id }
}

async function main() {
  console.log('☁️ Cargando logo oficial de Nubo Pets...')
  const logo = await uploadImage('public/brand/logo-nubo-pets.png', 'Logo oficial Nubo Pets')

  console.log('📚 Creando categorías...')
  for (const category of categories) {
    await client.createOrReplace(category)
  }

  console.log('🧸 Subiendo imágenes de productos de prueba...')
  const images = {
    mordedor: await uploadImage('seed/assets/mordedor-nube.png', 'Mordedor Nube Fresh'),
    puzzle: await uploadImage('seed/assets/puzzle-premios.png', 'Puzzle de premios Nubo'),
    pelota: await uploadImage('seed/assets/pelota-rebote.png', 'Pelota Turbo Bounce'),
    cuerda: await uploadImage('seed/assets/cuerda-dental.png', 'Cuerda Dental Duo'),
    peluche: await uploadImage('seed/assets/peluche-calma.png', 'Peluche Calma Cloud')
  }

  console.log('⚙️ Creando configuración de tienda...')
  await client.createOrReplace({
    _id: 'siteSettings',
    _type: 'siteSettings',
    storeName: 'Nubo Pets',
    logo,
    whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '573054093993',
    instagramHandle: process.env.NEXT_PUBLIC_INSTAGRAM_HANDLE || 'nubopets',
    tiktokHandle: process.env.NEXT_PUBLIC_TIKTOK_HANDLE || 'nubopets',
    baseCity: process.env.NEXT_PUBLIC_BASE_CITY || 'Bogotá',
    announcement: 'Envíos a toda Colombia | Compra fácil por WhatsApp',
    freeShippingText: 'Despachamos desde Bogotá a toda Colombia',
    seoTitle: 'Nubo Pets | Juguetes y accesorios para mascotas',
    seoDescription: 'Juguetes para ansiedad, mordida, entrenamiento mental, energía y diversión. Compra por WhatsApp con envíos a toda Colombia.'
  })

  console.log('🛒 Creando productos de prueba reales en Sanity...')
  const products = [
    {
      _id: 'product-mordedor-nube-fresh',
      _type: 'product',
      name: 'Mordedor Nube Fresh',
      slug: { _type: 'slug', current: 'mordedor-nube-fresh' },
      shortDescription: 'Mordedor texturizado para cachorros y perros que necesitan canalizar la mordida.',
      description: 'Juguete de prueba para validar el catálogo real. Ideal para publicar, editar o reemplazar desde Sanity cuando tengas inventario físico.',
      priceCOP: 34900,
      compareAtPriceCOP: 42900,
      categories: [ref('category-mordida'), ref('category-diversion')],
      images: [images.mordedor],
      stockStatus: 'available',
      isActive: true,
      isFeatured: true,
      tags: ['Nuevo', 'Cachorros'],
      recommendedFor: 'cachorros y perros pequeños/medianos',
      sizeGuide: 'Aprox. 12 cm',
      careInstructions: 'Supervisa el juego y reemplaza si ves desgaste excesivo.'
    },
    {
      _id: 'product-puzzle-premios-nubo',
      _type: 'product',
      name: 'Puzzle de Premios Nubo',
      slug: { _type: 'slug', current: 'puzzle-premios-nubo' },
      shortDescription: 'Juguete interactivo para esconder snacks y activar el olfato y la mente.',
      description: 'Producto de prueba cargado desde el CMS. Sirve para validar filtros, categorías, carrito y checkout de WhatsApp.',
      priceCOP: 54900,
      categories: [ref('category-entrenamiento-mental'), ref('category-ansiedad')],
      images: [images.puzzle],
      stockStatus: 'available',
      isActive: true,
      isFeatured: true,
      tags: ['Interactivo', 'Mental'],
      recommendedFor: 'perros curiosos o que se aburren fácil',
      sizeGuide: 'Aprox. 20 cm',
      careInstructions: 'Usar con snacks secos y limpiar después de cada sesión.'
    },
    {
      _id: 'product-pelota-turbo-bounce',
      _type: 'product',
      name: 'Pelota Turbo Bounce',
      slug: { _type: 'slug', current: 'pelota-turbo-bounce' },
      shortDescription: 'Pelota de rebote para juegos de persecución, parque y perros con mucha energía.',
      description: 'Producto de prueba para flujo real. Edita precio, imágenes y disponibilidad en Sanity.',
      priceCOP: 28900,
      categories: [ref('category-energia'), ref('category-diversion')],
      images: [images.pelota],
      stockStatus: 'available',
      isActive: true,
      isFeatured: false,
      tags: ['Energía', 'Parque'],
      recommendedFor: 'perros activos de todos los tamaños',
      sizeGuide: 'Diámetro aprox. 7 cm',
      careInstructions: 'No usar como mordedor principal en perros destructores.'
    },
    {
      _id: 'product-cuerda-dental-duo',
      _type: 'product',
      name: 'Cuerda Dental Duo',
      slug: { _type: 'slug', current: 'cuerda-dental-duo' },
      shortDescription: 'Cuerda resistente para juegos de jalar y apoyo de limpieza dental durante el juego.',
      description: 'Producto inicial para validar la experiencia ecommerce sin cuentas.',
      priceCOP: 31900,
      categories: [ref('category-mordida'), ref('category-energia')],
      images: [images.cuerda],
      stockStatus: 'available',
      isActive: true,
      isFeatured: false,
      tags: ['Mordida', 'Jalar'],
      recommendedFor: 'perros medianos con energía',
      sizeGuide: 'Aprox. 26 cm',
      careInstructions: 'Lavar y dejar secar al aire.'
    },
    {
      _id: 'product-peluche-calma-cloud',
      _type: 'product',
      name: 'Peluche Calma Cloud',
      slug: { _type: 'slug', current: 'peluche-calma-cloud' },
      shortDescription: 'Peluche suave para compañía, descanso y momentos tranquilos en casa.',
      description: 'Producto de prueba para revisar visualmente cards, filtros y mensaje de WhatsApp.',
      priceCOP: 39900,
      categories: [ref('category-ansiedad'), ref('category-diversion')],
      images: [images.peluche],
      stockStatus: 'available',
      isActive: true,
      isFeatured: true,
      tags: ['Suave', 'Compañía'],
      recommendedFor: 'perros tranquilos o cachorros',
      sizeGuide: 'Aprox. 18 cm',
      careInstructions: 'No recomendado para perros altamente destructores.'
    }
  ]

  for (const product of products) {
    await client.createOrReplace(product)
  }

  console.log('\n✅ Listo. Sanity ya tiene configuración, categorías y productos de prueba reales.')
  console.log('Abre la tienda con: npm run dev')
  console.log('Panel editable: http://localhost:3000/studio\n')
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
