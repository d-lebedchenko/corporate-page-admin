import type { GlobalConfig } from 'payload'
import { link } from '@/fields/link'
import { revalidateHeader } from './hooks/revalidateHeader'

export const Header: GlobalConfig = {
  slug: 'header',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'logo',
      type: 'upload',
      relationTo: 'media',
      label: 'Logo',
    },
    {
      name: 'links',
      type: 'array',
      label: 'Navigation Links',
      fields: [
        link({ appearances: false }), // основна лінка
        {
          name: 'subLinks',
          type: 'array',
          label: 'Sub Links',
          fields: [
            link({ appearances: false }) // підпосилання
          ],
          admin: {
            initCollapsed: true,
          }
        }
      ],
      maxRows: 6,
      admin: {
        initCollapsed: true,
        components: {
          RowLabel: '@/Header/RowLabel#RowLabel',
        },
      },
    },
    {
      name: 'socialLabel',
      type: 'text',
      label: 'Social Label',
      localized: true,
    },
    {
      name: 'social',
      type: 'array',
      label: 'Social Links',
      fields: [
        link({ appearances: false }),
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          label: 'Icon/Image',
        }
      ],
      admin: {
        initCollapsed: true,
      }
    }
  ],
  hooks: {
    afterChange: [revalidateHeader],
  },
}
