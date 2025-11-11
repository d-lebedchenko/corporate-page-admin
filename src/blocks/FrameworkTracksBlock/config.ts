import type { Block } from 'payload'

export const FrameworkTracksBlock: Block = {
  slug: 'framework-tracks-block',
  interfaceName: 'FrameworkTracksBlock',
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
          name: 'title',
          type: 'text',
          localized: true,
          required: true,
        },
        {
          name: 'description',
          type: 'textarea',
          localized: true,
          required: true,
        },
      ],
    },
  ],
}
