import type { Block } from 'payload'
import { link } from '@/fields/link'

export const BreadcrumbsBlock: Block = {
  slug: 'breadcrumbs',
  interfaceName: 'BreadcrumbsBlock',
  labels: {
    plural: 'BreadcrumbsBlocks',
    singular: 'BreadcrumbsBlock',
  },
  fields: [
    {
      name: 'list',
      type: 'array',
      fields: [
        link({
          appearances: false,
        }),
      ],
      admin: {
        initCollapsed: true,
      },
    },
  ],
}
