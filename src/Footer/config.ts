import type { GlobalConfig } from 'payload'

import { link } from '@/fields/link'
import { revalidateFooter } from './hooks/revalidateFooter'

export const Footer: GlobalConfig = {
  slug: 'footer',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'navLabel',
      type: 'text',
      localized: true,
    },
    {
      name: 'navItems',
      type: 'array',
      fields: [
        link({
          appearances: false,
        }),
      ],
      maxRows: 6,
      admin: {
        initCollapsed: true,
        components: {
          RowLabel: '@/Footer/RowLabel#RowLabel',
        },
      },
    },
    {
      name: 'followLabel',
      type: 'text',
      localized: true,
    },
    {
      name: 'followItems',
      type: 'array',
      fields: [
        link({
          appearances: false,
        }),
      ],
      maxRows: 6,
      admin: {
        initCollapsed: true,
        components: {
          RowLabel: '@/Footer/RowLabel#RowLabel',
        },
      },
    },
    {
      name: 'privacyLink',
      type: 'group',
      fields: [
        link({
          appearances: false,
        }),
      ],
    },
    {
      name: 'termsLink',
      type: 'group',
      fields: [
        link({
          appearances: false,
        }),
      ],
    },
    {
      name: 'rights',
      type: 'text',
      localized: true,
    },
  ],
  hooks: {
    afterChange: [revalidateFooter],
  },
}
