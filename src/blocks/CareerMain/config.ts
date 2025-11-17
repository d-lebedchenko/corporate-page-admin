import type { Block } from 'payload'

export const CareerMainBlock: Block = {
  slug: 'career-main-block',
  interfaceName: 'CareerMainBlock',
  labels: {
    plural: 'CareerMainBlocks',
    singular: 'CareerMainBlock',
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
      name: 'titleGreen',
      type: 'text',
      label: 'Title (Green)',
      required: true,
      localized: true,
    },
    {
      name: 'subtitle',
      type: 'textarea',
      label: 'Subtitle',
      required: true,
      localized: true,
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      label: 'Image',
    },
  ],
}
