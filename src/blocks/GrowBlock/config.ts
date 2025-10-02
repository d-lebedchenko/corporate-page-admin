import type { Block } from 'payload'
import { link } from '@/fields/link'

export const GrowBlock: Block = {
  slug: 'grow-block',
  interfaceName: 'GrowBlock',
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
    link({
      appearances: false,
      overrides: { name: 'button' },
    }),
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      label: 'Image',
    }
  ],
}
