import type { GlobalConfig } from 'payload'
import { anyone } from '@/access/anyone'
import { seoMetaTab } from '@/fields/seoMetaTab'

export const BlogMainPage: GlobalConfig = {
  slug: 'blog-main-page',
  access: {
    read: anyone,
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
