import type { MetadataRoute } from 'next'
import { siteConfig } from '@/configs/site.config'

// Crawlers that put sites into AI answers. "*" already allows them, but their docs ask for a named rule
const AI_SEARCH = ['OAI-SearchBot', 'ChatGPT-User', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User']
// Crawlers that collect text for AI models
const AI_TRAINING = ['GPTBot', 'ClaudeBot', 'Google-Extended', 'Applebot-Extended', 'CCBot']

export default function robots(): MetadataRoute.Robots {
	return {
		rules: [
			{ userAgent: '*', allow: '/' },
			{ userAgent: [...AI_SEARCH, ...AI_TRAINING], allow: '/' },
		],
		sitemap: `${siteConfig.siteUrl}/sitemap.xml`,
	}
}
