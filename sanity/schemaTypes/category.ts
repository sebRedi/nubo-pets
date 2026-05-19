import { defineField, defineType } from 'sanity'

export const category = defineType({
  name: 'category',
  title: 'Categoría',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Nombre',
      type: 'string',
      validation: (Rule) => Rule.required()
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'title', maxLength: 96 },
      validation: (Rule) => Rule.required()
    }),
    defineField({
      name: 'description',
      title: 'Descripción corta',
      type: 'text',
      rows: 3
    }),
    defineField({
      name: 'icon',
      title: 'Ícono / emoji',
      type: 'string',
      description: 'Ejemplo: 🧠, ⚡, 🦷, 🐾'
    }),
    defineField({
      name: 'color',
      title: 'Color visual',
      type: 'string',
      initialValue: 'aqua',
      options: {
        list: [
          { title: 'Aqua Nubo', value: 'aqua' },
          { title: 'Naranja Nubo', value: 'orange' },
          { title: 'Menta', value: 'mint' },
          { title: 'Morado suave', value: 'purple' },
          { title: 'Amarillo energía', value: 'yellow' }
        ]
      }
    }),
    defineField({
      name: 'order',
      title: 'Orden de aparición',
      type: 'number',
      initialValue: 0
    }),
    defineField({
      name: 'isActive',
      title: 'Mostrar en la tienda',
      type: 'boolean',
      initialValue: true
    })
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'description'
    }
  }
})
