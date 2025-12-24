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
          name: 'keyTasksTitle',
          type: 'text',
          localized: true,
          label: 'keyTasksTitle (Optional) replaces default title keyTasks',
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
          name: 'techStacksTitle',
          type: 'text',
          localized: true,
          label: 'techStacksTitle (Optional) replaces default title for techStacks',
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
