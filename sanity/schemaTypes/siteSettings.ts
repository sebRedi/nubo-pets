import { defineField, defineType } from 'sanity'

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Configuración de tienda',
  type: 'document',
  fields: [
    defineField({ name: 'storeName', title: 'Nombre de la tienda', type: 'string', initialValue: 'Nubo Pets' }),
    defineField({ name: 'logo', title: 'Logo principal', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'whatsappNumber', title: 'Número de WhatsApp', type: 'string', description: 'Formato internacional sin +. Ej: 573054093993' }),
    defineField({ name: 'instagramHandle', title: 'Instagram', type: 'string', description: 'Sin @. Ej: nubopets' }),
    defineField({ name: 'tiktokHandle', title: 'TikTok', type: 'string', description: 'Sin @. Ej: nubopets' }),
    defineField({ name: 'baseCity', title: 'Ciudad base de operación', type: 'string', initialValue: 'Bogotá' }),
    defineField({ name: 'announcement', title: 'Mensaje superior', type: 'string', initialValue: 'Envíos a toda Colombia | Compra fácil por WhatsApp' }),
    defineField({ name: 'freeShippingText', title: 'Texto de envíos', type: 'string', initialValue: 'Despachamos desde Bogotá a toda Colombia' }),
    defineField({ name: 'seoTitle', title: 'Título SEO', type: 'string', initialValue: 'Nubo Pets | Juguetes y accesorios para mascotas' }),
    defineField({ name: 'seoDescription', title: 'Descripción SEO', type: 'text', rows: 3 })
  ],
  preview: {
    select: {
      title: 'storeName',
      subtitle: 'announcement',
      media: 'logo'
    }
  }
})
