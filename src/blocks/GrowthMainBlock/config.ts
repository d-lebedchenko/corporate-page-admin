import type { Block } from 'payload'

export const GrowthMainBlock: Block = {
  slug: 'growth-main-block',
  interfaceName: 'GrowthMainBlock',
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
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      required: true,
    }
  ],
}
