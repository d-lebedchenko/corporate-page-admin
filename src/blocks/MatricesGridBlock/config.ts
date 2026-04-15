import type { Block } from 'payload'

export const MatricesGridBlock: Block = {
  slug: 'mgb',
  interfaceName: 'MatricesGridBlock',
  labels: {
    singular: 'MatricesGridBlock',
    plural: 'MatricesGridBlock',
  },
  dbName: 'mgb',
  fields: [
    {
      name: 'categories',
      type: 'array',
      label: 'Категорії Матриці',
      dbName: 'mcats',
      minRows: 1,
      fields: [
        {
          name: 'title',
          type: 'text',
          label: 'Заголовок Категорії',
          required: true,
          localized: true,
        },
        {
          name: 'hidden',
          type: 'checkbox',
          label: 'Приховати категорію',
          defaultValue: false,
          admin: {
            description: 'Категорія не відображатиметься на сайті, але залишається в базі даних',
          },
        },
        {
          name: 'queryValue',
          type: 'text',
          required: true,
          admin: {
            description: 'Example: /career/matrices?matricesCat=${queryValue}',
          },
        },
        {
          name: 'subcategories',
          type: 'array',
          label: 'Підкатегорії',
          dbName: 'msub',
          minRows: 1,
          fields: [
            {
              name: 'title',
              type: 'text',
              label: 'Заголовок Підкатегорії',
              required: true,
              localized: true,
            },
            {
              name: 'list',
              type: 'array',
              label: 'Елементи Списку',
              dbName: 'mlist',
              minRows: 1,
              fields: [
                {
                  name: 'title',
                  type: 'text',
                  label: 'Заголовок Елемента',
                  required: true,
                  localized: true,
                },
                {
                  name: 'gap',
                  type: 'checkbox',
                  label: 'Add gap on mobile between content',
                  defaultValue: false,
                },
                {
                  name: 'textL',
                  type: 'richText',
                  label: 'Текст (Ліва Колонка)',
                  required: true,
                  localized: true,
                },
                {
                  name: 'textR',
                  type: 'richText',
                  label: 'Текст (Права Колонка)',
                  localized: true,
                },
              ],
            },
          ],
        },
      ],
    },
  ],
}
