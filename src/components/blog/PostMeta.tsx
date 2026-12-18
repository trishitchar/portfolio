import { BLOG_CATEGORIES } from '@/configs/blog.config'
import type { PostSummary } from '@/lib/blog'

const formatDate = (iso: string) => new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })

export default function PostMeta({ post }: { post: PostSummary }) {
	return (
		<p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-muted-foreground">
			<span className="bg-surface border border-grid px-2 py-0.5">{BLOG_CATEGORIES[post.category]}</span>
			<time dateTime={post.date}>{formatDate(post.date)}</time>
			<span>{post.readingMinutes} min read</span>
			{post.when && <span>Memory from {post.when}</span>}
			{post.draft && <span className="text-destructive">Draft</span>}
		</p>
	)
}
