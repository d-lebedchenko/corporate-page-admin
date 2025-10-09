import type { Block } from 'payload'
import { link } from '@/fields/link'

import { defaultLexical } from '@/fields/lexicalCustom'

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
    },
    {
      name: 'subtitle',
      type: 'text',
      label: 'Subtitle',
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      label: 'Image',
    },
    {
      name: 'text',
      type: 'textarea',
      label: 'Text',
    },
    {
      name: 'runningText',
      type: 'text',
      label: 'Running Text',
    },
    link({
      appearances: false,
      overrides: { name: 'button' }, // тут переіменовуємо group
    }),
  ],
}
