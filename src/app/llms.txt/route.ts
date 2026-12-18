import { siteConfig } from '@/configs/site.config'
import { skillsConfig } from '@/configs/skills.config'
import { getPosts } from '@/lib/blog'
import { getLife } from '@/lib/life'

export const dynamic = 'force-static'

export async function GET() {
	const { siteUrl, links } = siteConfig
	const posts = await getPosts()
	const life = await getLife()

	const text = `# Trishit Char

> Trishit Char is a full stack developer from West Bengal, India, with 2+ years of professional experience building AI-powered applications, blockchain, and scalable web solutions. Open to freelance and full-time work.

Skills: ${skillsConfig.flatMap(({ technologies }) => technologies).join(', ')}.

## Pages

- [Experience](${siteUrl}/experience): Work at RevMaxx and Tecosys, with results
- [Projects](${siteUrl}/projects): AI-flix and TcharGram
- [FAQ](${siteUrl}/faq): Availability, skills and location
- [Contact](${siteUrl}/contact): Email and booking a call
- [Blog](${siteUrl}/blog): Life updates, memories and technical writing
${life ? `- [${life.title}](${siteUrl}/life): ${life.description}\n` : ''}${posts.length ? `\n## Blog posts\n\n${posts.map(post => `- [${post.title}](${siteUrl}/blog/${post.slug}): ${post.description}`).join('\n')}\n` : ''}
## Profiles

- [GitHub](${links.github})
- [LinkedIn](${links.linkedin})
- [X](${links.x})

## Optional

- [Full text of this site](${siteUrl}/llms-full.txt)
`

	return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
