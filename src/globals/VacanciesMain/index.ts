import type { GlobalConfig } from 'payload'
import { anyone } from '@/access/anyone'
import { CareerMainBlock } from '@/blocks/CareerMain/config'
import { BreadcrumbsBlock } from '@/blocks/Breadcrumbs/config'
import { MatricesMainBlock } from '@/blocks/MatricesMainBlock/config'
import { seoMetaTab } from '@/fields/seoMetaTab'

export const VacanciesMain: GlobalConfig = {
  slug: 'vacancies-main',
  access: {
    read: anyone,
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Content',
          fields: [
            {
              name: 'hero',
              type: 'blocks',
              blocks: [
                CareerMainBlock,
                MatricesMainBlock,
                BreadcrumbsBlock,
              ],
              required: true,
              maxRows: 2,
            },
          ],
        },
        seoMetaTab,
      ],
    },
  ],
}
