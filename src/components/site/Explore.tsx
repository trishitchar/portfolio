import Link from 'next/link'
import Scene from './Scene'

const LIFE = { href: '/life', label: 'My life', caption: 'Childhood, home and the people who made me.' }

const ITEMS = [
	{ href: '/projects', label: 'Projects', caption: 'AI-flix, TcharGram and how I built them.' },
	{ href: '/blog', label: 'Blog', caption: 'Life updates, memories and tech notes.' },
	{ href: '/contact', label: 'Contact', caption: 'Email me or book a call.' },
]

export default function Explore({ showLife }: { showLife: boolean }) {
	const items = showLife ? [LIFE, ...ITEMS] : ITEMS

	return (
		<nav aria-labelledby="explore-title">
			<div className="p-4 md:p-8">
				<h2 id="explore-title" className="text-2xl md:text-4xl font-bold mb-2">
					Look around
				</h2>
				<p className="text-muted-foreground text-sm md:text-base mb-6 md:mb-8">More than my resume</p>
				<ul className={`grid grid-cols-1 gap-px bg-grid ${showLife ? 'sm:grid-cols-2 lg:grid-cols-4' : 'sm:grid-cols-3'}`}>
					{items.map(({ href, label, caption }) => (
						<li key={href}>
							<Link href={href} className="group block h-full bg-background p-4 transition-colors duration-300 hover:bg-grid-hover md:p-6">
								<span className="block font-semibold">
									{label}{' '}
									<span className="inline-block text-muted-foreground transition-transform duration-300 motion-safe:group-hover:translate-x-1" aria-hidden="true">
										→
									</span>
								</span>
								<span className="mt-1 block text-sm text-muted-foreground">{caption}</span>
							</Link>
						</li>
					))}
				</ul>
			</div>
			<Scene className="scene-fade" />
		</nav>
	)
}
