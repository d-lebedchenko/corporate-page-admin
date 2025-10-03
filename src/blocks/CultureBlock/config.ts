import type { Block } from 'payload'
// import { link } from '@/fields/link'

export const CultureBlock: Block = {
  slug: 'culture',
  interfaceName: 'CultureBlock',
  fields: [
    {
      name: 'title',
      type: 'text',
      label: 'title',
    },
    {
      name: 'subtitle',
      type: 'text',
      label: 'subtitle',
    },
    {
      name: 'features',
      type: 'array',
      label: 'features',
      fields: [
        {
          name: 'title',
          type: 'text',
          label: 'title',
        },
        {
          name: 'text',
          type: 'text',
          label: 'text',
        },
      ],
      admin: {
        initCollapsed: true,
      }
    }
  ],
}
