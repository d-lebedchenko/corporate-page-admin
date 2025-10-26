import type { Block } from 'payload'

export const AboutTracksBlock: Block = {
  slug: 'about-tracks-block',
  interfaceName: 'AboutTracksBlock',
  fields: [
    {
      name: 'title',
      type: 'text',
      localized: true,
    },
    {
      name: 'tracks',
      type: 'array',
      fields: [
        {
          name: 'title',
          type: 'text',
          localized: true,
          required: true,
        },
        {
          name: 'keyTasks',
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
        {
          name: 'techStacks',
          type: 'array',
          fields: [
            {
              name: 'title',
              type: 'text',
              localized: true,
              required: true,
            },
            {
              name: 'value',
              type: 'textarea',
              localized: true,
              required: true,
            },
          ],
        },
      ],
    },
  ],
}
