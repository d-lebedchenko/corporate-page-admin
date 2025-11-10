import type { Block } from 'payload'

export const CareerStatsBlock: Block = {
  slug: 'career-stats',
  interfaceName: 'CareerStatsBlock',
  labels: {
    plural: 'CareerStatsBlock',
    singular: 'CareerStatsBlock',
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
      name: 'text',
      type: 'richText',
      label: 'Text',
      required: true,
      localized: true,
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      label: 'Image',
      required: true,
    },
    {
      name: 'imageMobile',
      type: 'upload',
      relationTo: 'media',
      label: 'Image mobile',
      required: true,
    },
    {
      name: 'growTitle',
      type: 'text',
      label: 'Grow Title',
      localized: true,
      required: true,
    },
    {
      name: 'growSubtitle',
      type: 'text',
      label: 'Grow Subtitle',
      localized: true,
      required: true,
    },
    {
      name: 'expertsTitle',
      type: 'text',
      label: 'Experts Title',
      required: true,
      localized: true,
    },
    {
      name: 'expertsSubtitle',
      type: 'text',
      label: 'Experts Subtitle',
      localized: true,
      required: true,
    },
    {
      name: 'employeesTitle',
      type: 'text',
      label: 'Employees Title',
      required: true,
      localized: true,
    },
    {
      name: 'employeesSubtitle',
      type: 'text',
      label: 'Employees Subtitle',
      localized: true,
      required: true,
    },
  ],
}
