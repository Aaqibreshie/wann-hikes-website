import { defineType, defineField } from 'sanity'

export const upcomingTrek = defineType({
  name: 'upcomingTrek',
  title: 'Upcoming Trek',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Trek Title',
      type: 'string',
    }),
    defineField({
      name: 'slug',
      title: 'URL Slug',
      type: 'slug',
      options: { source: 'title' }
    }),
    defineField({
      name: 'date',
      title: 'Dates',
      type: 'string',
    }),
    defineField({
      name: 'status',
      title: 'Status / Slots',
      type: 'string',
    }),
    defineField({
      name: 'statusColor',
      title: 'Status Color',
      type: 'string',
      initialValue: 'var(--accent-gold)'
    }),
    defineField({
      name: 'image',
      title: 'Cover Image',
      type: 'image',
      options: { hotspot: true }
    }),
  ],
})
