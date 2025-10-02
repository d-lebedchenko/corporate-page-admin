import type { Block } from 'payload'
import { link } from '@/fields/link'

import { defaultLexical } from '@/fields/lexicalCustom'

export const GridBlock: Block = {
  slug: 'grid-block',
  interfaceName: 'GridBlock',
  labels: {
    plural: 'GridBlock',
    singular: 'GridBlock',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      label: 'Title',
      required: true,
    },
    {
      name: 'titleGreen',
      type: 'text',
      label: 'titleGreen',
      required: true,
    },
    // {
    //   name: 'subtitle',
    //   type: 'richText',
    //   editor: defaultLexical,
    // },
    {
      name: 'directionTitle',
      type: 'text',
      label: 'directionTitle',
      required: true,
    },
    {
      name: 'directionSubtitle',
      type: 'text',
      label: 'directionSubtitle',
    },
    {
      name: 'schemaTitle',
      type: 'text',
      label: 'schemaTitle',
      required: true,
    },
    {
      name: 'schemaSubtitle',
      type: 'text',
      label: 'schemaSubtitle',
    },
    {
      name: 'expertsTitle',
      type: 'text',
      label: 'expertsTitle',
      required: true,
    },
    {
      name: 'expertsSubtitle',
      type: 'text',
      label: 'expertsSubtitle',
    },
    link({
      appearances: false,
      overrides: { name: 'button' },
    }),
    
    {
      name: 'partners',
      type: 'array',
      label: 'Partners Links',
      fields: [
        link({ appearances: false }),
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          label: 'Icon/Image',
        }
      ],
      admin: {
        initCollapsed: true,
      }
    }
  ],
}
