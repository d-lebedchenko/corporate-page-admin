import type { Block } from 'payload'
import { link } from '@/fields/link'

export const ContentImageBlock: Block = {
  slug: 'content-image-block',
  interfaceName: 'ContentImageBlock',
  fields: [
    {
      name: 'title',
      type: 'text',
      label: 'title',
      localized: true,
      required: true,
    },
    {
      name: 'isTitleBig',
      type: 'checkbox',
      label: 'Make title big',
      defaultValue: false,
    },
    {
      name: 'isTitleGreen',
      type: 'checkbox',
      label: 'Make title green',
      defaultValue: false,
    },
    {
      name: 'subtitle',
      type: 'text',
      label: 'subtitle',
    },
    {
      name: 'text',
      type: 'richText',
      label: 'Text',
      localized: true,
      required: true,
    },
    
    {
      name: 'isButtonHide',
      type: 'checkbox',
      label: 'Hide button',
      defaultValue: false,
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
      required: true,
    }
  ],
}
