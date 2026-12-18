import { notFound } from 'next/navigation'
import { ImageResponse } from 'next/og'
import sharp from 'sharp'
import { getPost, getPosts, publicFile } from '@/lib/blog'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'
export const alt = 'Blog post by Trishit Char'
export const dynamicParams = false

export async function generateStaticParams() {
	return (await getPosts()).map(({ slug }) => ({ slug }))
}

export default async function OGImage({ params }: { params: Promise<{ slug: string }> }) {
	const post = await getPost((await params).slug)
	if (!post) notFound()

	const cover = post.cover?.startsWith('/') && (await sharp(publicFile(post.cover)).rotate().resize(480, 630, { fit: 'cover' }).jpeg().toBuffer())

	return new ImageResponse(
		<div style={{ width: '100%', height: '100%', display: 'flex', background: '#0b0b0b', color: '#ffffff' }}>
			<div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 64 }}>
				<div style={{ fontSize: 32, color: '#E49366' }}>trishit.dev/blog</div>
				<div style={{ fontSize: post.title.length > 50 ? 52 : 68, marginTop: 16, lineHeight: 1.15 }}>{post.title}</div>
				<div style={{ fontSize: 32, marginTop: 24, color: '#b0b0b0' }}>by Trishit Char</div>
			</div>
			{cover && (
				// biome-ignore lint/performance/noImgElement: ImageResponse only supports plain img
				<img src={`data:image/jpeg;base64,${cover.toString('base64')}`} alt="" width={480} height={630} />
			)}
		</div>,
		size
	)
}
