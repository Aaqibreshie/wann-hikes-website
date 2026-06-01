import { defineType, defineField } from 'sanity'

export const galleryGroup = defineType({
  name: 'galleryGroup',
  title: 'Gallery Group',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Group Title',
      type: 'string',
    }),
    defineField({
      name: 'date',
      title: 'Date / Subtitle',
      type: 'string',
    }),
    defineField({
      name: 'span',
      title: 'Grid Span Style',
      type: 'string',
      options: {
        list: [
          { title: 'Large', value: 'large' },
          { title: 'Horizontal', value: 'horizontal' },
          { title: 'Vertical', value: 'vertical' },
          { title: 'Square', value: 'square' },
        ]
      },
      initialValue: 'large'
    }),
    defineField({
      name: 'images',
      title: 'Images',
      type: 'array',
      of: [
        {
          type: 'image',
          options: { hotspot: true },
          fields: [
            {
              name: 'alt',
              type: 'string',
              title: 'Alternative text',
            }
          ]
        }
      ]
    }),
  ],
})
