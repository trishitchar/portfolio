import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import PostBody from '@/components/blog/PostBody'
import PostMeta from '@/components/blog/PostMeta'
import BackLink from '@/components/site/BackLink'
import EditLink from '@/components/site/EditLink'
import PageFrame from '@/components/site/PageFrame'
import { siteConfig } from '@/configs/site.config'
import { getImageSize, getPost, getPosts } from '@/lib/blog'

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
	return (await getPosts()).map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const post = await getPost((await params).slug)
	if (!post) return {}
	const { title, description, date, updated, tags } = post
	const url = `${siteConfig.siteUrl}/blog/${post.slug}`

	return {
		title: { absolute: `${title} | Trishit Char` },
		description,
		keywords: tags,
		alternates: { canonical: url },
		openGraph: { title, description, url, type: 'article', siteName: 'Trishit Char Portfolio', publishedTime: date, modifiedTime: updated ?? date, authors: [siteConfig.siteUrl], tags },
		twitter: { card: 'summary_large_image', creator: '@trishitchar', title, description },
	}
}

export default async function PostPage({ params }: Props) {
	const post = await getPost((await params).slug)
	if (!post) notFound()
	const morePosts = (await getPosts())
		.filter(({ slug }) => slug !== post.slug)
		// Same category first. The sort is stable, so each group stays newest first
		.sort((a, b) => Number(b.category === post.category) - Number(a.category === post.category))
		.slice(0, 3)

	const url = `${siteConfig.siteUrl}/blog/${post.slug}`
	const author = { '@type': 'Person', ...siteConfig.creator }
	const jsonLd = [
		{
			'@context': 'https://schema.org',
			'@type': 'BlogPosting',
			headline: post.title,
			description: post.description,
			datePublished: post.date,
			dateModified: post.updated ?? post.date,
			image: post.cover ? new URL(post.cover, siteConfig.siteUrl).href : `${url}/opengraph-image`,
			keywords: post.tags.join(', '),
			articleSection: post.category,
			mainEntityOfPage: url,
			author,
			publisher: author,
		},
		{
			'@context': 'https://schema.org',
			'@type': 'BreadcrumbList',
			itemListElement: [
				{ '@type': 'ListItem', position: 1, name: 'Home', item: siteConfig.siteUrl },
				{ '@type': 'ListItem', position: 2, name: 'Blog', item: `${siteConfig.siteUrl}/blog` },
				{ '@type': 'ListItem', position: 3, name: post.title, item: url },
			],
		},
	]

	return (
		<PageFrame plain>
			<article className="mx-auto max-w-2xl">
				<nav className="flex items-center justify-between text-sm text-muted-foreground">
					<BackLink href="/blog">Back to blog</BackLink>
					<EditLink to={`collection/posts/item/${post.slug}`} />
				</nav>
				<header className="mt-8 mb-8 space-y-4">
					<h1 className="text-3xl md:text-5xl font-bold text-balance">{post.title}</h1>
					<PostMeta post={post} />
					{post.cover && (
						<Image
							src={post.cover}
							alt={post.coverAlt ?? ''}
							{...(await getImageSize(post.cover))}
							sizes="(min-width: 768px) 672px, 100vw"
							priority
							className="max-h-56 w-full object-cover md:max-h-64"
						/>
					)}
				</header>
				<PostBody imageFolder={`/blog/${post.slug}`} content={post.content} />
				{post.tags.length > 0 && (
					<footer className="mt-12 flex flex-wrap gap-2">
						{post.tags.map(tag => (
							<Link key={tag} href={`/blog?q=${encodeURIComponent(tag)}`} className="text-sm text-muted-foreground hover:text-foreground">
								#{tag}
							</Link>
						))}
					</footer>
				)}
				{morePosts.length > 0 && (
					<aside className="mt-16 border-t border-grid pt-8">
						<h2 className="text-lg font-semibold">Keep reading</h2>
						<ul className="mt-4 space-y-4">
							{morePosts.map(more => (
								<li key={more.slug}>
									<Link href={`/blog/${more.slug}`} className="underline-offset-4 hover:underline">
										{more.title}
									</Link>
									<PostMeta post={more} />
								</li>
							))}
						</ul>
					</aside>
				)}
			</article>
			<script
				type="application/ld+json"
				// biome-ignore lint/security/noDangerouslySetInnerHtml: own content, with "<" escaped
				dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
			/>
		</PageFrame>
	)
}
