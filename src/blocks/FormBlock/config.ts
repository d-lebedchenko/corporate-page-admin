import type { Block } from 'payload'

export const FormBlock: Block = {
  slug: 'form-block',
  interfaceName: 'FormBlock',
  fields: [
    {
      name: 'runingTitle',
      type: 'text',
      label: 'runingTitle',
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      label: 'Image',
    },
    {
      name: 'name',
      type: 'text',
      label: 'name',
    },
    {
      name: 'email',
      type: 'text',
      label: 'email',
    },
    {
      name: 'file',
      type: 'text',
      label: 'file',
    },
    {
      name: 'fileHint',
      type: 'text',
      label: 'fileHint',
    },
    {
      name: 'btnText',
      type: 'text',
      label: 'btnText',
    },
  ],
}
