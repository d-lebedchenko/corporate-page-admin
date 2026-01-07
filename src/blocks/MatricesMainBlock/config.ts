import type { Block } from 'payload'

export const MatricesMainBlock: Block = {
  slug: 'matrices-main-block',
  interfaceName: 'MatricesMainBlock',
  labels: {
    plural: 'HeroBlocks',
    singular: 'HeroBlock',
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
      label: '(Optional) additional green title',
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
