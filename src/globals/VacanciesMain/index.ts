import type { GlobalConfig } from 'payload'
import { anyone } from '@/access/anyone'
import { authenticated } from '@/access/authenticated'
import { CareerMainBlock } from '@/blocks/CareerMain/config'
import { BreadcrumbsBlock } from '@/blocks/Breadcrumbs/config'
import { MatricesMainBlock } from '@/blocks/MatricesMainBlock/config'
import { seoMetaTab } from '@/fields/seoMetaTab'

export const VacanciesMain: GlobalConfig = {
  slug: 'vacancies-main',
  access: {
    read: anyone,
    update: authenticated,
  },
  versions: {
    drafts: {
      autosave: {
        interval: 2000,
      },
    },
    max: 50,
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
