import type { Block } from 'payload'

export const MatricesMainBlock: Block = {
  slug: 'matrices-main-block',
  interfaceName: 'MatricesMainBlock',
  labels: {
    plural: 'MatricesMainBlocks',
    singular: 'MatricesMainBlock',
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
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      label: 'Image',
    },
    {
      name: 'imageDesktop',
      type: 'upload',
      relationTo: 'media',
      label: 'Image Desktop',
    },
  ],
}
