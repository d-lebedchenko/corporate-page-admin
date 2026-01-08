import type { GlobalConfig } from 'payload'
import { anyone } from '@/access/anyone'
import { authenticated } from '@/access/authenticated'
import { seoMetaTab } from '@/fields/seoMetaTab'

export const BlogMainPage: GlobalConfig = {
  slug: 'blog-main-page',
  access: {
    read: anyone,
    update: authenticated,
  },
  versions: {
    drafts: {
      autosave: {
        interval: 2000,
      },
    },
    max: 50,
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Content',
          fields: [
            {
              name: 'title',
              type: 'text',
              localized: true,
            },
            {
              name: 'subtitle',
              type: 'text',
              localized: true,
            },
            {
              name: 'image',
              type: 'upload',
              relationTo: 'media',
              filterOptions: {
                mimeType: { contains: 'image/' },
              },
            },
          ],
        },
        seoMetaTab,
      ],
    },
  ],
}
