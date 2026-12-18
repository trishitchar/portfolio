import type { Metadata } from 'next'
import { Kalam } from 'next/font/google'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import PostBody from '@/components/blog/PostBody'
import BackLink from '@/components/site/BackLink'
import EditLink from '@/components/site/EditLink'
import PageFrame from '@/components/site/PageFrame'
import PageHeader from '@/components/site/PageHeader'
import Scene from '@/components/site/Scene'
import { getImageSize, getPosts } from '@/lib/blog'
import { getLife } from '@/lib/life'

// Handwriting, used only for the dates and photo captions on this page
const handwriting = Kalam({ subsets: ['latin'], weight: '400', variable: '--font-hand' })

const url = 'https://www.trishit.dev/life'

export async function generateMetadata(): Promise<Metadata> {
	const life = await getLife()
	if (!life) return {}
	const title = `${life.title} | Trishit Char`
	const { description } = life
	const images = [life.cover ?? '/opengraph-image.png']

	return {
		title: { absolute: title },
		description,
		alternates: { canonical: url },
		openGraph: { title, description, url, siteName: 'Trishit Char Portfolio', type: 'profile', images },
		twitter: { card: 'summary_large_image', creator: '@trishitchar', title, description, images },
	}
}

export default async function LifePage() {
	const life = await getLife()
	if (!life) notFound()
	const posts = (await getPosts()).filter(post => post.category !== 'tech').slice(0, 5)

	return (
		<PageFrame className={`${handwriting.variable} [&_figcaption]:font-[family-name:var(--font-hand)] [&_figcaption]:text-base`}>
			<div className="mb-6 flex flex-wrap gap-3">
				<BackLink href="/">Home</BackLink>
				<EditLink to="singleton/life">Edit opening letter</EditLink>
				<EditLink to="collection/chapters/create">Add a chapter</EditLink>
			</div>
			<PageHeader title={life.title}>{life.description}</PageHeader>
			{life.cover ? (
				<Image src={life.cover} alt={life.coverAlt ?? ''} {...(await getImageSize(life.cover))} sizes="(min-width: 1180px) 880px, 100vw" priority className="mb-10 h-auto w-full" />
			) : (
				<Scene className="mb-10" />
			)}
			<div className="max-w-2xl">
				<PostBody imageFolder="/life" content={life.content} />
			</div>

			{life.chapters.map(({ id, title, when, draft, content }) => (
				<section key={id} id={id} className="mt-20 grid gap-x-8 sm:grid-cols-[130px_minmax(0,1fr)]">
					<p className="font-[family-name:var(--font-hand)] text-lg text-link sm:pt-0.5">{when}</p>
					<div className="max-w-2xl">
						<h2 className="mb-4 text-xl md:text-2xl font-bold">
							<span className="mark">{title}</span>
							{draft && <span className="ml-3 text-sm font-normal text-destructive">Draft</span>}
							<EditLink to={`collection/chapters/item/${id}`} />
						</h2>
						<PostBody imageFolder="/life" content={content} />
					</div>
				</section>
			))}

			{posts.length > 0 && (
				<aside className="mt-20">
					<h2 className="text-lg font-semibold">More stories from the blog</h2>
					<ul className="mt-3 space-y-2 text-[15px]">
						{posts.map(post => (
							<li key={post.slug}>
								<Link href={`/blog/${post.slug}`} className="underline underline-offset-4">
									{post.title}
								</Link>
							</li>
						))}
					</ul>
				</aside>
			)}
		</PageFrame>
	)
}
