import type { Block } from 'payload'

export const Nolimitslock: Block = {
  slug: 'nolimits-block',
  interfaceName: 'Nolimitslock',
  fields: [
    {
      name: 'title',
      type: 'text',
      label: 'title',
    },
    {
      name: 'subtitle',
      type: 'text',
      label: 'subtitle',
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      label: 'Image',
    }
  ],
}
