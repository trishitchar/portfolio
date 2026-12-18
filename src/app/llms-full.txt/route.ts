import { EXPERIENCES } from '@/components/Experience'
import { faqs } from '@/components/FAQ'
import { projectsData } from '@/components/Projects'
import { siteConfig } from '@/configs/site.config'
import { skillsConfig } from '@/configs/skills.config'
import { getPosts } from '@/lib/blog'

export const dynamic = 'force-static'

/** Built from the same data as the pages, so it never says more than they do */
export async function GET() {
	const { siteUrl } = siteConfig
	const posts = await getPosts()

	const sections = [
		'# Trishit Char: full site text',
		`Source: ${siteUrl}`,
		'## Skills',
		skillsConfig.map(({ category, technologies }) => `- ${category}: ${technologies.join(', ')}`).join('\n'),
		'## Experience and education',
		...EXPERIENCES.map(({ title, company, period, details = [] }) => `### ${title}, ${company} (${period})\n\n${details.map(detail => `- ${detail}`).join('\n')}`),
		'## Projects',
		...projectsData.map(({ name, description, techStack, githubUrl }) => `### ${name}\n\n${description}\n\nBuilt with ${techStack.join(', ')}. Code: ${githubUrl}`),
		'## Questions and answers',
		...faqs.map(({ question, answer }) => `### ${question}\n\n${answer}`),
		...(posts.length ? ['## Blog posts'] : []),
		...posts.map(post => `### ${post.title}\n\n${siteUrl}/blog/${post.slug} (${post.date.slice(0, 10)})\n\n${post.content.trim()}`),
	]

	return new Response(`${sections.join('\n\n')}\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
