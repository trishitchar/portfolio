import { readdir, readFile } from 'node:fs/promises'
import path from 'node:path'
import matter from 'gray-matter'
import { cache } from 'react'
import sharp from 'sharp'
import { z } from 'zod'
import { BLOG_CATEGORIES, type BlogCategory } from '@/configs/blog.config'

const POSTS_DIR = path.join(process.cwd(), 'content/blog')
const PUBLIC_DIR = path.join(process.cwd(), 'public')

const frontmatterSchema = z.object({
	title: z.string().min(1),
	description: z.string().default(''),
	date: z.coerce.date(),
	updated: z.coerce.date().optional(),
	category: z.enum(Object.keys(BLOG_CATEGORIES) as [BlogCategory, ...BlogCategory[]]),
	tags: z.array(z.string()).default([]),
	/** When the memory happened, free text like "Summer 2009" */
	when: z.coerce.string().optional(),
	cover: z.string().optional(),
	coverAlt: z.string().optional(),
	draft: z.boolean().default(false),
})

export type PostSummary = {
	slug: string
	title: string
	description: string
	date: string
	category: BlogCategory
	tags: string[]
	when?: string
	readingMinutes: number
	draft: boolean
	cover?: string
}

export type Post = PostSummary & { updated?: string; coverAlt?: string; content: string }

/** "photo.jpg" means public/<folder>/photo.jpg, where folder is "/blog/<slug>" or "/life" */
export function resolveImage(folder: string, src: string) {
	return /^(https?:)?\//.test(src) ? src : `${folder}/${src.replace(/^\.\//, '')}`
}

export function publicFile(src: string) {
	return path.join(PUBLIC_DIR, decodeURIComponent(src))
}

export const getImageSize = cache(async (src: string) => {
	const { autoOrient } = await sharp(publicFile(src)).metadata()
	return { width: autoOrient.width, height: autoOrient.height }
})

/** The start of the post, for posts without a summary */
function excerpt(content: string) {
	const text = toPlainText(content.replace(/^#.*$|!\[[^\]]*\]\([^)]*\)/gm, ''))
	return text.length <= 155 ? text : `${text.slice(0, text.lastIndexOf(' ', 152))}...`
}

async function readPost(file: string): Promise<Post> {
	const slug = file.replace(/\.md$/, '')
	const { data, content } = matter(await readFile(path.join(POSTS_DIR, file), 'utf8'))
	const parsed = frontmatterSchema.safeParse(data)
	if (!parsed.success) throw new Error(`content/blog/${file}: ${z.prettifyError(parsed.error)}`)

	const { date, updated, cover, description, ...rest } = parsed.data
	return {
		...rest,
		description: description.trim() || excerpt(content),
		slug,
		content,
		date: date.toISOString(),
		updated: updated?.toISOString(),
		cover: cover && resolveImage(`/blog/${slug}`, cover),
		readingMinutes: Math.max(1, Math.round(content.split(/\s+/).length / 220)),
	}
}

/** Newest first. Drafts are only included while running `pnpm dev`. */
export const getPosts = cache(async () => {
	const files = (await readdir(POSTS_DIR)).filter(file => file.endsWith('.md'))
	const posts = await Promise.all(files.map(readPost))
	return posts.filter(post => !post.draft || process.env.NODE_ENV === 'development').sort((a, b) => b.date.localeCompare(a.date))
})

export async function getPost(slug: string) {
	return (await getPosts()).find(post => post.slug === slug)
}

export function toSummary({ slug, title, description, date, category, tags, when, readingMinutes, draft, cover }: Post): PostSummary {
	return { slug, title, description, date, category, tags, when, readingMinutes, draft, cover }
}

function toPlainText(content: string) {
	return content
		.replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1')
		.replace(/[#>*_`|~\\]+|^\s*[-+]\s|-{3,}/gm, ' ')
		.replace(/\s+/g, ' ')
		.trim()
}

/** Post body as lowercase plain text, for search */
export const toSearchText = (content: string) => toPlainText(content).toLowerCase()
