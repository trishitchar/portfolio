import type { Metadata } from 'next'
import BlogList from '@/components/blog/BlogList'
import BackLink from '@/components/site/BackLink'
import EditLink from '@/components/site/EditLink'
import PageFrame from '@/components/site/PageFrame'
import PageHeader from '@/components/site/PageHeader'
import { getPosts, toSummary } from '@/lib/blog'

const title = 'Blog | Trishit Char'
const description = 'Personal writing by Trishit Char: life updates, childhood memories and photos, and technical posts on web and mobile development.'
const url = 'https://www.trishit.dev/blog'

export const metadata: Metadata = {
	title: { absolute: title },
	description,
	alternates: { canonical: url, types: { 'application/rss+xml': '/rss.xml' } },
	openGraph: { title, description, url, siteName: 'Trishit Char Portfolio', type: 'website', images: ['/opengraph-image.png'] },
	twitter: { card: 'summary_large_image', creator: '@trishitchar', title, description, images: ['/opengraph-image.png'] },
}

export default async function BlogPage() {
	const posts = await getPosts()

	return (
		<PageFrame plain>
			<div className="mb-6 flex flex-wrap gap-3">
				<BackLink href="/">Home</BackLink>
				<EditLink to="collection/posts">Write a post (only you see this)</EditLink>
			</div>
			<PageHeader title="Blog">Life updates, old memories, and things I learn while building software.</PageHeader>
			<BlogList posts={posts.map(toSummary)} />
		</PageFrame>
	)
}
