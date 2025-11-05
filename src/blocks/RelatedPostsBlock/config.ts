import type { Block } from 'payload'

export const RelatedPostsBlock: Block = {
  slug: 'related-posts-block',
  interfaceName: 'RelatedPostsBlock',
  fields: [
    {
      name: 'title',
      type: 'text',
      localized: true,
      admin: {
        description: 'Optional. Leave empty to use the default title.',
      },
    },
    {
      name: 'posts',
      type: 'relationship',
      relationTo: 'blog-posts',
      required: true,
      hasMany: true,
      maxRows: 2,
    },
  ],
}
