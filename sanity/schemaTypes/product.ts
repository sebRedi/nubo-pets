import { defineArrayMember, defineField, defineType } from 'sanity'

export const product = defineType({
  name: 'product',
  title: 'Producto',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Nombre del producto',
      type: 'string',
      validation: (Rule) => Rule.required()
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'name', maxLength: 96 },
      validation: (Rule) => Rule.required()
    }),
    defineField({
      name: 'shortDescription',
      title: 'Descripción corta para card',
      type: 'text',
      rows: 2,
      validation: (Rule) => Rule.required().max(170)
    }),
    defineField({
      name: 'description',
      title: 'Descripción completa',
      type: 'text',
      rows: 5
    }),
    defineField({
      name: 'priceCOP',
      title: 'Precio en COP',
      type: 'number',
      validation: (Rule) => Rule.required().min(0)
    }),
    defineField({
      name: 'compareAtPriceCOP',
      title: 'Precio antes / referencia en COP',
      type: 'number',
      description: 'Opcional. Sirve para mostrar descuento.'
    }),
    defineField({
      name: 'categories',
      title: 'Categorías',
      type: 'array',
      of: [defineArrayMember({ type: 'reference', to: [{ type: 'category' }] })],
      validation: (Rule) => Rule.required().min(1)
    }),
    defineField({
      name: 'images',
      title: 'Imágenes del producto',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'image',
          options: { hotspot: true },
          fields: [
            defineField({
              name: 'alt',
              title: 'Texto alternativo',
              type: 'string'
            })
          ]
        })
      ],
      validation: (Rule) => Rule.required().min(1)
    }),
    defineField({
      name: 'stockStatus',
      title: 'Estado de inventario',
      type: 'string',
      initialValue: 'available',
      options: {
        list: [
          { title: 'Disponible', value: 'available' },
          { title: 'Agotado', value: 'sold_out' },
          { title: 'Próximamente', value: 'coming_soon' }
        ],
        layout: 'radio'
      }
    }),
    defineField({
      name: 'isActive',
      title: 'Mostrar en la tienda',
      type: 'boolean',
      initialValue: true
    }),
    defineField({
      name: 'isFeatured',
      title: 'Producto destacado',
      type: 'boolean',
      initialValue: false
    }),
    defineField({
      name: 'tags',
      title: 'Etiquetas comerciales',
      type: 'array',
      of: [defineArrayMember({ type: 'string' })],
      options: { layout: 'tags' },
      description: 'Ejemplo: Nuevo, Más vendido, Ideal cachorros, Interactivo.'
    }),
    defineField({
      name: 'recommendedFor',
      title: 'Recomendado para',
      type: 'string',
      description: 'Ejemplo: perros pequeños y medianos, cachorros en etapa de mordida.'
    }),
    defineField({
      name: 'sizeGuide',
      title: 'Tamaño / medidas',
      type: 'string'
    }),
    defineField({
      name: 'careInstructions',
      title: 'Notas de uso o cuidado',
      type: 'text',
      rows: 3
    })
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'stockStatus',
      media: 'images.0'
    }
  }
})
