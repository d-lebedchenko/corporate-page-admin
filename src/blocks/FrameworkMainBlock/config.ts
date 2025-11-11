import type { Block } from 'payload'

export const FrameworkMainBlock: Block = {
  slug: 'framework-main-block',
  interfaceName: 'FrameworkMainBlock',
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
      filterOptions: {
        mimeType: { contains: 'image/' },
      },
    },
  ],
}
