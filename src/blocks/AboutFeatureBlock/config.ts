import type { Block } from 'payload'

export const AboutFeatureBlock: Block = {
  slug: 'about-feature-block',
  interfaceName: 'AboutFeatureBlock',
  fields: [
    {
      name: 'animation',
      type: 'select',
      required: true,
      options: [
        { label: 'Cross', value: 'cross' },
        { label: 'Square', value: 'square' },
        { label: 'Petal', value: 'petal' },
        { label: 'Capsules', value: 'capsules' },
        { label: 'Circles', value: 'circles' },
      ],
    },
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
      name: 'noListStyle',
      type: 'checkbox',
      label: 'remove list style',
      defaultValue: false,
    },
    {
      name: 'points',
      type: 'array',
      fields: [
        {
          name: 'text',
          type: 'textarea',
          localized: true,
          required: true,
        },
      ],
    },
    {
      name: 'highlights',
      type: 'array',
      fields: [
        {
          name: 'text',
          type: 'text',
          localized: true,
          required: true,
        },
      ],
    },
    {
      name: 'person',
      type: 'group',
      fields: [
        {
          name: 'avatar',
          type: 'upload',
          relationTo: 'media',
          admin: {
            description: 'Image size: 80x80',
          },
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
    },
  ],
}
