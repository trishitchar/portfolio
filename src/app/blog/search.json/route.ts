import { getPosts, toSearchText } from '@/lib/blog'

export const dynamic = 'force-static'

export async function GET() {
	const posts = await getPosts()
	return Response.json(Object.fromEntries(posts.map(post => [post.slug, toSearchText(post.content)])))
}
