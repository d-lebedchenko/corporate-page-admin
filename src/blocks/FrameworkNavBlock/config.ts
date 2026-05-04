import type { Block } from 'payload'
import { link } from '@/fields/link'

export const FrameworkNavBlock: Block = {
  slug: 'framework-nav-block',
  interfaceName: 'FrameworkNavBlock',
  fields: [
    {
      name: 'title',
      type: 'text',
      localized: true,
    },
    {
      name: 'items',
      type: 'array',
      fields: [
        link({ appearances: false }),
        {
          name: 'hidden',
          type: 'checkbox',
          label: 'Приховати',
          defaultValue: false,
        },
      ],
    },
  ],
}
