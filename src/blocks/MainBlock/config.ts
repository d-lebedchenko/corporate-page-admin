import type { Block } from 'payload'
import { link } from '@/fields/link'

export const MainBlock: Block = {
  slug: 'main-block',
  interfaceName: 'MainBlock',
  labels: {
    plural: 'MainBlocks',
    singular: 'MainBlock',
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
      name: 'subtitle',
      type: 'textarea',
      label: 'Subtitle',
      localized: true,
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      label: 'Image',
    },
    {
      name: 'imageTablet',
      type: 'upload',
      relationTo: 'media',
      label: 'ImageTablet',
    },
    {
      name: 'text',
      type: 'textarea',
      label: 'Text',
      localized: true,
    },
    {
      name: 'runningText',
      type: 'text',
      label: 'Running Text',
      localized: true,
    },
    link({
      appearances: false,
      overrides: { name: 'button' },
    }),
  ],
}
