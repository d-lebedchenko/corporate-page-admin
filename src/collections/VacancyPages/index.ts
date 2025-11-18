import type { CollectionConfig } from 'payload'

import { authenticated } from '@/access/authenticated'
import { authenticatedOrPublished } from '@/access/authenticatedOrPublished'
import { slugField } from '@/fields/slug'
import { populatePublishedAt } from '@/hooks/populatePublishedAt'
import { seoMetaTab } from '@/fields/seoMetaTab'

export const VacancyPages: CollectionConfig = {
  slug: 'vacancy-pages',
  access: {
    create: authenticated,
    delete: authenticated,
    read: authenticatedOrPublished,
    update: authenticated,
  },
  defaultPopulate: {
    slug: true,
    title: true,
    department: true,
    locations: true,
    applyLink: true,
  },
  admin: {
    defaultColumns: ['pageName', 'slug', 'updatedAt'],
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
      name: 'publishedAt',
      type: 'date',
      admin: {
        position: 'sidebar',
      },
    },
    ...slugField('pageName'),
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Content',
          fields: [
            {
              name: 'title',
              type: 'text',
              required: true,
              localized: true,
            },
            {
              name: 'department',
              type: 'relationship',
              relationTo: 'vacancy-departments',
              required: true,
            },
            {
              name: 'locations',
              type: 'relationship',
              relationTo: 'vacancy-locations',
              hasMany: true,
            },
            {
              name: 'employmentType',
              type: 'select',
              required: true,
              options: [
                { label: 'Повна зайнятість', value: 'full_time' },
                { label: 'Неповна зайнятість', value: 'part_time' },
              ],
            },
            {
              name: 'applyLink',
              type: 'text',
              required: true,
              localized: true,
            },
            {
              name: 'contentSections',
              type: 'array',
              fields: [
                {
                  name: 'content',
                  type: 'richText',
                  localized: true,
                  required: true,
                },
                {
                  name: 'biggerMarginBottom',
                  type: 'checkbox',
                },
              ],
            },
          ],
        },
        seoMetaTab,
      ],
    },
  ],
  hooks: {
    beforeChange: [populatePublishedAt],
  },
  versions: {
    drafts: {
      autosave: {
        interval: 2000, // We set this interval for optimal live preview
      },
      schedulePublish: true,
    },
    maxPerDoc: 50,
  },
}
