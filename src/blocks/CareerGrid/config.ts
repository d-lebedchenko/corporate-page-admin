import type { Block } from 'payload'

export const CareerGridBlock: Block = {
  slug: 'career-grid',
  interfaceName: 'CareerGridBlock',
  labels: {
    plural: 'CareerGridBlock',
    singular: 'CareerGridBlock',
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
      name: 'frameworkTitle',
      type: 'text',
      label: 'Framework Title',
      localized: true,
      required: true,
    },
    {
      name: 'frameworkText',
      type: 'text',
      label: 'Framework Text',
      localized: true,
      required: true,
    },
    {
      name: 'communitiesTitle',
      type: 'text',
      label: 'Communities Title',
      required: true,
      localized: true,
    },
    {
      name: 'communitiesText',
      type: 'text',
      label: 'Communities Text',
      localized: true,
      required: true,
    },
    {
      name: 'systemTitle',
      type: 'text',
      label: 'System Title',
      required: true,
      localized: true,
    },
    {
      name: 'systemText',
      type: 'text',
      label: 'System Text',
      localized: true,
      required: true,
    },
    {
      name: 'supportTitle',
      type: 'text',
      label: 'Support Title',
      required: true,
      localized: true,
    },
    {
      name: 'supportText',
      type: 'text',
      label: 'Support Text',
      localized: true,
      required: true,
    },
    {
      name: 'clubsTitle',
      type: 'text',
      label: 'Clubs Title',
      required: true,
      localized: true,
    },
    {
      name: 'clubsText',
      type: 'text',
      label: 'Clubs Text',
      localized: true,
      required: true,
    },
  ],
}
