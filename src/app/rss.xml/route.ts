import { siteConfig } from '@/configs/site.config'
import { getPosts } from '@/lib/blog'

export const dynamic = 'force-static'

const escapeXml = (text: string) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

export async function GET() {
	const { siteUrl } = siteConfig
	const items = (await getPosts()).map(post => {
		const link = `${siteUrl}/blog/${post.slug}`
		return `
		<item>
			<title>${escapeXml(post.title)}</title>
			<link>${link}</link>
			<guid>${link}</guid>
			<description>${escapeXml(post.description)}</description>
			<category>${post.category}</category>
			<pubDate>${new Date(post.date).toUTCString()}</pubDate>
		</item>`
	})

	const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
	<channel>
		<title>Trishit Char's Blog</title>
		<link>${siteUrl}/blog</link>
		<description>Life updates, memories and technical writing by Trishit Char.</description>
		<language>en</language>
		<atom:link href="${siteUrl}/rss.xml" rel="self" type="application/rss+xml" />${items.join('')}
	</channel>
</rss>`

	return new Response(rss, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } })
}
