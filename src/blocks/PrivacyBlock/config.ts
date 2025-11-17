import type { Block } from 'payload'

export const PrivacyBlock: Block = {
  slug: 'privacy-block',
  interfaceName: 'PrivacyBlock',
  labels: {
    plural: 'PrivacyBlock',
    singular: 'PrivacyBlock',
  }, 
  fields: [
    {
      name: 'title',
      type: 'text',
      label: 'Title',
      required: true,
      localized: true,
    },
    {
      name: 'lastUpdated',
      type: 'text',
      label: 'lastUpdated',
      required: true,
      localized: true,
    },
    {
      name: 'sections',
      type: 'array',
      required: true,
      fields: [
        {
          name: 'title',
          type: 'text',
          localized: true,
          required: true,
        },
        {
          name: 'titleContent',
          type: 'text',
          label: 'Extra title for content, when title not correct for content',
          localized: true,
        },
        {
          name: 'text',
          type: 'richText',
          localized: true,
          required: true,
        },
      ],
    },
    {
      name: 'footnote',
      type: 'text',
      label: 'Footnote(optional)',
      localized: true,
    },
  ],
}