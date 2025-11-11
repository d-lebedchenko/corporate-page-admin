import type { Block } from 'payload'

export const FrameworkWhyBlock: Block = {
  slug: 'framework-why-block',
  interfaceName: 'FrameworkWhyBlock',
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
        {
          name: 'text',
          type: 'textarea',
          localized: true,
          required: true,
        },
      ],
    },
  ],
}
