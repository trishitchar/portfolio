import type { MetadataRoute } from 'next'
import { siteConfig } from '@/configs/site.config'
import { getPosts } from '@/lib/blog'
import { getLife } from '@/lib/life'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
	const baseUrl = siteConfig.siteUrl
	const posts = await getPosts()
	const life = await getLife()

	// No lastModified here: a date that changes on every build teaches search engines to ignore it
	const staticPages = ['', '/experience', '/projects', '/blog', '/faq', '/contact'].map(page => ({ url: `${baseUrl}${page}` }))

	const blogItems: MetadataRoute.Sitemap = posts.map(post => ({
		url: `${baseUrl}/blog/${post.slug}`,
		lastModified: post.updated ?? post.date,
		images: post.cover ? [new URL(post.cover, baseUrl).href] : undefined,
	}))

	const lifeItems: MetadataRoute.Sitemap = life ? [{ url: `${baseUrl}/life`, images: life.cover ? [new URL(life.cover, baseUrl).href] : undefined }] : []

	return [...staticPages, ...lifeItems, ...blogItems]
}
