import type { Block } from 'payload'
import { link } from '@/fields/link'

export const FrameworkContentBlock: Block = {
  slug: 'framework-content-block',
  interfaceName: 'FrameworkContentBlock',
  fields: [
    {
      name: 'title',
      type: 'text',
      localized: true,
    },
    {
      name: 'description',
      type: 'textarea',
      localized: true,
    },
    link({
      appearances: false,
      overrides: { name: 'button' },
    }),
    {
      name: 'animation',
      type: 'select',
      required: true,
      defaultValue: 'circles',
      options: [
        { label: 'Circles', value: 'circles' },
      ],
    },
  ],
}
