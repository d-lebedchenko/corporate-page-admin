import type { Block } from 'payload'

export const PostContentBlock: Block = {
  slug: 'post-content-block',
  interfaceName: 'PostContentBlock',
  fields: [
    {
      name: 'sections',
      type: 'array',
      required: true,
      fields: [
        {
          name: 'title',
          type: 'text',
          localized: true,
          admin: {
            description: 'The title that appears in both the content and the table of contents.',
          },
        },
        {
          name: 'text',
          type: 'richText',
          localized: true,
          required: true,
        },
        {
          name: 'biggerMarginBottom',
          type: 'checkbox',
        },
      ],
    },
  ],
}
