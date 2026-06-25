import type { CollectionConfig } from 'payload'

export const Campaign: CollectionConfig = {
  slug: 'campaign',
  access: {
    read: () => true,
    create: () => true,
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },
    {
      name: 'description',
      type: 'text',
      required: true,
    },
    {
      name: 'events',
      type: 'relationship',
      relationTo: 'event',
      hasMany: true,
    },
  ],
}
