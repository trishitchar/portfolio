import Image from 'next/image'
import Link from 'next/link'
import { MarkdownAsync } from 'react-markdown'
import rehypePrettyCode from 'rehype-pretty-code'
import rehypeSlug from 'rehype-slug'
import rehypeUnwrapImages from 'rehype-unwrap-images'
import remarkGfm from 'remark-gfm'
import { getImageSize, resolveImage } from '@/lib/blog'

async function PostImage({ src, alt, caption }: { src: string; alt: string; caption?: string }) {
	const isLocal = src.startsWith('/')
	return (
		<figure>
			{isLocal ? (
				<Image src={src} alt={alt} {...(await getImageSize(src))} sizes="(min-width: 768px) 672px, 100vw" className="w-full h-auto" />
			) : (
				// biome-ignore lint/performance/noImgElement: remote images have no known size or allowed host
				<img src={src} alt={alt} loading="lazy" className="w-full h-auto" />
			)}
			{caption && <figcaption>{caption}</figcaption>}
		</figure>
	)
}

export default function PostBody({ imageFolder, content }: { imageFolder: string; content: string }) {
	return (
		<div className="prose dark:prose-invert max-w-none prose-headings:scroll-mt-20 prose-a:text-link prose-pre:rounded-none">
			<MarkdownAsync
				remarkPlugins={[remarkGfm]}
				rehypePlugins={[rehypeSlug, rehypeUnwrapImages, [rehypePrettyCode, { theme: { light: 'github-light', dark: 'github-dark' } }]]}
				components={{
					// The page title is the only h1
					h1: ({ id, children }) => <h2 id={id}>{children}</h2>,
					a: ({ href = '', children }) =>
						/^https?:/.test(href) ? (
							<a href={href} target="_blank" rel="noopener noreferrer">
								{children}
							</a>
						) : (
							<Link href={href}>{children}</Link>
						),
					img: ({ src, alt, title }) => (typeof src === 'string' ? <PostImage src={resolveImage(imageFolder, src)} alt={alt ?? ''} caption={title} /> : null),
				}}
			>
				{content}
			</MarkdownAsync>
		</div>
	)
}
