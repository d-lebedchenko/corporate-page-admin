import type { Block } from 'payload'

export const CareerStickySlider: Block = {
  slug: 'career-sticky-slider',
  interfaceName: 'CareerStickySlider',
  labels: {
    plural: 'CareerStickySlider',
    singular: 'CareerStickySlider',
  }, 
  fields: [
    {
      name: 'title',
      type: 'text',
      label: 'Title',
      localized: true,
      required: true,
    },
    {
      name: 'subTitle',
      type: 'text',
      label: 'subTitle',
      localized: true,
      required: true,
    },
    {
      name: 'icon',
      type: 'upload',
      relationTo: 'media',
      label: 'Icon',
      localized: false,
      required: true,
    },
    {
      name: 'slides',
      type: 'array',
      label: 'Slides',
      localized: true,
      minRows: 1,
      fields: [
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          label: 'Slide Image',
          required: true,
        },
      ],
    },
    
    {
      name: 'slidesMobile',
      type: 'array',
      label: 'Slides Mobile ',
      localized: true,
      minRows: 1,
      fields: [
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          label: 'Slide Image',
          required: true,
        },
      ],
    },
  ],
}