import type { CollectionConfig } from 'payload'

import { anyone } from '@/access/anyone'
import { authenticated } from '@/access/authenticated'

export const BlogCategories: CollectionConfig = {
  slug: 'blog-categories',
  access: {
    create: authenticated,
    delete: authenticated,
    read: anyone,
    update: authenticated,
  },
  defaultPopulate: {
    label: true,
  },
  admin: {
    useAsTitle: 'pageName',
  },
  fields: [
    {
      name: 'pageName',
      type: 'text',
      required: true,
      admin: {
        position: 'sidebar',
        description: 'Name of the page shown in the admin UI.',
      },
    },
    {
      name: 'label',
      type: 'text',
      required: true,
      localized: true,
    },
  ],
}
