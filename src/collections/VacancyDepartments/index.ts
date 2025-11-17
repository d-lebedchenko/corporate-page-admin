import type { CollectionConfig } from 'payload'

import { anyone } from '@/access/anyone'
import { authenticated } from '@/access/authenticated'
import { slugField } from '@/fields/slug'

export const VacancyDepartments: CollectionConfig = {
  slug: 'vacancy-departments',
  access: {
    create: authenticated,
    delete: authenticated,
    read: anyone,
    update: authenticated,
  },
  defaultPopulate: {
    slug: true,
    label: true,
  },
  admin: {
    defaultColumns: ['pageName', 'slug', 'label', 'updatedAt', 'createdAt'],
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
    ...slugField('pageName'),
    {
      name: 'label',
      type: 'text',
      required: true,
      localized: true,
    },
  ],
}
