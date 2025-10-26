import type { Block } from 'payload'

export const AboutQuoteBlock: Block = {
  slug: 'about-quote-block',
  interfaceName: 'AboutQuoteBlock',
  fields: [
    {
      name: 'sectionTitle',
      type: 'text',
      localized: true,
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      required: true,
    },
    {
      name: 'quote',
      type: 'textarea',
      localized: true,
      required: true,
    },
    {
      name: 'name',
      type: 'text',
      localized: true,
    },
    {
      name: 'position',
      type: 'text',
      localized: true,
    },
  ],
}
