import type { CollectionConfig } from 'payload'

import { authenticated } from '@/access/authenticated'
import { authenticatedOrPublished } from '@/access/authenticatedOrPublished'
import { slugField } from '@/fields/slug'
import { populatePublishedAt } from '@/hooks/populatePublishedAt'
import { seoMetaTab } from '@/fields/seoMetaTab'
import { PostContentBlock } from '@/blocks/PostContentBlock/config'
import { RelatedPostsBlock } from '@/blocks/RelatedPostsBlock/config'

export const BlogPosts: CollectionConfig = {
  slug: 'blog-posts',
  access: {
    create: authenticated,
    delete: authenticated,
    read: authenticatedOrPublished,
    update: authenticated,
  },
  defaultPopulate: {
    slug: true,
    title: true,
    description: true,
    image: true,
    categories: true,
    publishedAt: true,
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
              name: 'description',
              type: 'textarea',
              required: true,
              localized: true,
            },
            {
              name: 'image',
              type: 'upload',
              relationTo: 'media',
              required: true,
              filterOptions: {
                mimeType: { contains: 'image/' },
              },
            },
            {
              name: 'categories',
              type: 'relationship',
              relationTo: 'blog-categories',
              hasMany: true,
            },
            {
              name: 'Blocks',
              type: 'blocks',
              blocks: [
                PostContentBlock,
                RelatedPostsBlock,
              ],
              required: true,
              admin: {
                initCollapsed: true,
              },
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
