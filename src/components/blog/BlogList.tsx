'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { BLOG_CATEGORIES, type BlogCategory } from '@/configs/blog.config'
import type { PostSummary } from '@/lib/blog'
import PostMeta from './PostMeta'

const FILTERS = [['all', 'All'], ...Object.entries(BLOG_CATEGORIES)] as ['all' | BlogCategory, string][]

export default function BlogList({ posts }: { posts: PostSummary[] }) {
	const [query, setQuery] = useState('')
	const [category, setCategory] = useState<'all' | BlogCategory>('all')
	const [bodies, setBodies] = useState<Record<string, string>>()

	// Read the URL after mount, so the static HTML always lists every post for crawlers
	useEffect(() => {
		const params = new URLSearchParams(window.location.search)
		const fromUrl = params.get('category')
		setQuery(params.get('q') ?? '')
		if (fromUrl && fromUrl in BLOG_CATEGORIES) setCategory(fromUrl as BlogCategory)
	}, [])

	const searching = query.trim() !== ''
	useEffect(() => {
		if (!searching || bodies) return
		fetch('/blog/search.json')
			.then(res => (res.ok ? res.json() : {}))
			.then(setBodies)
			.catch(() => setBodies({}))
	}, [searching, bodies])

	const update = (nextQuery: string, nextCategory: 'all' | BlogCategory) => {
		setQuery(nextQuery)
		setCategory(nextCategory)
		const params = new URLSearchParams()
		if (nextQuery.trim()) params.set('q', nextQuery.trim())
		if (nextCategory !== 'all') params.set('category', nextCategory)
		window.history.replaceState(null, '', params.size ? `/blog?${params}` : '/blog')
	}

	const words = query.toLowerCase().split(/\s+/).filter(Boolean)
	const results = posts.filter(post => {
		if (category !== 'all' && post.category !== category) return false
		const text = [post.title, post.description, post.when, BLOG_CATEGORIES[post.category], ...post.tags, bodies?.[post.slug]].join(' ').toLowerCase()
		return words.every(word => text.includes(word))
	})

	return (
		<>
			<search className="mb-10 flex flex-wrap items-center gap-x-6 gap-y-3">
				<input
					type="search"
					value={query}
					onChange={e => update(e.target.value, category)}
					placeholder="Search posts"
					aria-label="Search posts"
					className="h-11 w-full border-b border-foreground/25 bg-transparent text-base outline-none placeholder:text-muted-foreground focus:border-foreground sm:w-56"
				/>
				<div className="flex flex-wrap gap-x-5">
					{FILTERS.map(([key, label]) => (
						<button
							key={key}
							type="button"
							aria-pressed={category === key}
							onClick={() => update(query, key)}
							className="min-h-11 cursor-pointer text-sm text-muted-foreground hover:text-foreground aria-pressed:text-foreground aria-pressed:underline aria-pressed:underline-offset-8"
						>
							{label}
						</button>
					))}
				</div>
			</search>

			<p className="sr-only" aria-live="polite">
				{searching || category !== 'all' ? `${results.length} posts found` : ''}
			</p>

			{results.length === 0 && <p className="text-muted-foreground">{posts.length === 0 ? 'First post coming soon.' : 'No posts match. Try another word or category.'}</p>}

			<div className="divide-y divide-foreground/15 border-y border-foreground/15">
				{results.map(post => (
					<article key={post.slug} className="group relative flex items-start gap-4 py-7 sm:gap-8">
						<div className="min-w-0 flex-1">
							<h2 className="text-xl font-bold text-balance md:text-3xl">
								<Link href={`/blog/${post.slug}`} className="underline-offset-4 after:absolute after:inset-0 group-hover:underline">
									{post.title}
								</Link>
							</h2>
							<p className="mt-2.5 mb-3.5 line-clamp-3 text-[15px] text-foreground/80">{post.description}</p>
							<PostMeta post={post} />
						</div>
						{post.cover && (
							<div className="relative aspect-square w-20 shrink-0 overflow-hidden sm:aspect-[8/5] sm:w-44">
								<Image src={post.cover} alt="" fill sizes="(min-width: 640px) 176px, 130px" className="object-cover" />
							</div>
						)}
					</article>
				))}
			</div>
		</>
	)
}
