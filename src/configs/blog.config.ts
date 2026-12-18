export const BLOG_CATEGORIES = { life: 'Life', memories: 'Memories', tech: 'Tech' } as const

export type BlogCategory = keyof typeof BLOG_CATEGORIES
