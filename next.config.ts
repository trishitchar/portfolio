import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
	// Unknown post links are checked at request time, so the posts must ship with the server
	outputFileTracingIncludes: { '/blog/[slug]': ['./content/**/*'] },
	// Let resized images open in a tab. The default marks them as downloads
	images: { contentDispositionType: 'inline' },
}

export default nextConfig
