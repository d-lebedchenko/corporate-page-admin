import type { CollectionConfig } from 'payload'

import { authenticated } from '../../access/authenticated'
import { authenticatedOrPublished } from '../../access/authenticatedOrPublished'

import { populatePublishedAt } from '../../hooks/populatePublishedAt'
import { generatePreviewPath } from '../../utilities/generatePreviewPath'
// import { revalidateDelete, revalidatePage } from './hooks/revalidatePage'
import { MainBlock } from '../../blocks/MainBlock/config'
import { GridBlock } from '../../blocks/GridBlock/config'
import { CultureBlock } from '../../blocks/CultureBlock/config'
import { ContentImageBlock } from '../../blocks/ContentImageBlock/config'
import { Nolimitslock } from '../../blocks/NolimitsBlock/config'
import { FormBlock } from '../../blocks/FormBlock/config'
import { MatricesGridBlock } from '@/blocks/MatricesGridBlock/config'
import { BreadcrumbsBlock } from '@/blocks/Breadcrumbs/config'
import { MatricesMainBlock } from '@/blocks/MatricesMainBlock/config'
import { CareerMainBlock } from '@/blocks/CareerMain/config'
import { CareerStatsBlock } from '@/blocks/CareerStats/config'
import { CareerGridBlock } from '@/blocks/CareerGrid/config'
import { CareerStickySlider } from '@/blocks/CareerStickySlider/config'
import { GrowthMainBlock } from '@/blocks/GrowthMainBlock/config'
import { GrowthStoriesBlock } from '@/blocks/GrowthStoriesBlock/config'

import {
  MetaDescriptionField,
  MetaImageField,
  MetaTitleField,
  OverviewField,
  PreviewField,
} from '@payloadcms/plugin-seo/fields'

export const CareerPages: CollectionConfig<'pages'> = {
  slug: 'career-pages',
  access: {
    create: authenticated,
    delete: authenticated,
    read: authenticatedOrPublished,
    update: authenticated,
  },
  defaultPopulate: {
    title: true,
    slug: true,
  },
  admin: {
    defaultColumns: ['title', 'slug', 'updatedAt'],
    livePreview: {
      url: ({ data, req }) => {
        const path = generatePreviewPath({
          slug: typeof data?.slug === 'string' ? data.slug : '',
          collection: 'career-pages',
          req,
        })

        return path
      },
    },
    preview: (data, { req }) =>
      generatePreviewPath({
        slug: typeof data?.slug === 'string' ? data.slug : '',
        collection: 'career-pages',
        req,
      }),
    useAsTitle: 'title',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      type: 'tabs',
      tabs: [
        {
          fields: [
            {
              name: 'Blocks',
              type: 'blocks',

              blocks: [
                MainBlock,
                GridBlock,
                CultureBlock,
                ContentImageBlock,
                Nolimitslock,
                FormBlock,
                MatricesGridBlock,
                BreadcrumbsBlock,
                MatricesMainBlock,
                CareerMainBlock,
                CareerStatsBlock,
                CareerGridBlock,
                CareerStickySlider,
                GrowthMainBlock,
                GrowthStoriesBlock,
              ],
              required: true,
              admin: {
                initCollapsed: true,
              },
            },
          ],
          label: 'Content',
        },
        {
          name: 'meta',
          label: 'SEO',
          fields: [
            OverviewField({
              titlePath: 'meta.title',
              descriptionPath: 'meta.description',
              imagePath: 'meta.image',
            }),
            MetaTitleField({
              hasGenerateFn: true,
            }),
            MetaImageField({
              relationTo: 'media',
            }),

            MetaDescriptionField({}),
            PreviewField({
              hasGenerateFn: true,
              titlePath: 'meta.title',
              descriptionPath: 'meta.description',
            }),
          ],
        },
      ],
    },
    {
      name: 'publishedAt',
      type: 'date',
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'slug',
      type: 'text',
      label: 'Full URL Slug (e.g., career/matrices)',
      required: true,
      unique: true,
      admin: {
        description: 'Введіть повний шлях сторінки, включаючи слеші, але без початкового "/"',
        position: 'sidebar',
      },
    },
  ],
  hooks: {
    // afterChange: [revalidatePage],
    beforeChange: [populatePublishedAt],
    // afterDelete: [revalidateDelete],
  },
  versions: {
    drafts: {
      autosave: {
        interval: 2000,
      },
      schedulePublish: true,
    },
    maxPerDoc: 50,
  },
}
