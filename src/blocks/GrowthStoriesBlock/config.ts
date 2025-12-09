import type { Block } from 'payload'

export const GrowthStoriesBlock: Block = {
  slug: 'growth-stories-block',
  interfaceName: 'GrowthStoriesBlock',
  fields: [
    {
      name: 'stories',
      type: 'array',
      fields: [
        {
          name: 'title',
          type: 'text',
          localized: true,
        },
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          required: true,
        },
        {
          name: 'imageTablet',
          type: 'upload',
          relationTo: 'media',
        },
        {
          name: 'name',
          type: 'text',
          localized: true,
        },
        {
          name: 'position',
          type: 'text',
          localized: true,
        },
        {
          name: 'highlightedText',
          type: 'textarea',
          localized: true,
        },
        {
          name: 'text',
          type: 'textarea',
          localized: true,
        },
      ],
    },
  ],
}
