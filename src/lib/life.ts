import { readdir, readFile } from 'node:fs/promises'
import path from 'node:path'
import matter from 'gray-matter'
import { cache } from 'react'
import { z } from 'zod'
import { resolveImage } from '@/lib/blog'

const LIFE_DIR = path.join(process.cwd(), 'content/life')

const chapterSchema = z.object({ title: z.string().min(1), when: z.coerce.string().optional(), order: z.number().default(0), draft: z.boolean().default(false) })
const introSchema = chapterSchema.extend({ description: z.string().min(1), cover: z.string().optional(), coverAlt: z.string().optional() })

async function readLifeFile<T extends { draft: boolean }>(file: string, schema: z.ZodType<T>) {
	const { data, content } = matter(await readFile(path.join(LIFE_DIR, file), 'utf8'))
	const parsed = schema.safeParse(data)
	if (!parsed.success) throw new Error(`content/life/${file}: ${z.prettifyError(parsed.error)}`)
	return { ...parsed.data, id: path.basename(file, '.md'), content }
}

const isVisible = ({ draft }: { draft: boolean }) => !draft || process.env.NODE_ENV === 'development'

/** Undefined while intro.md is a draft, which hides the page everywhere. Drafts show in `pnpm dev`. */
export const getLife = cache(async () => {
	const intro = await readLifeFile('intro.md', introSchema)
	if (!isVisible(intro)) return undefined

	const files = (await readdir(path.join(LIFE_DIR, 'chapters'))).filter(file => file.endsWith('.md'))
	const chapters = await Promise.all(files.map(file => readLifeFile(`chapters/${file}`, chapterSchema)))
	return { ...intro, cover: intro.cover && resolveImage('/life', intro.cover), chapters: chapters.filter(isVisible).sort((a, b) => a.order - b.order) }
})
