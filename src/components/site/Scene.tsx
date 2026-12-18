import Image from 'next/image'

const shared = { width: 1980, height: 860, sizes: '(min-width: 1152px) 1120px, 100vw' }

/** A painted landscape: day in the light theme, night in the dark one. Lazy loading skips the hidden one */
export default function Scene({ className = '' }: { className?: string }) {
	return (
		<div className={className}>
			<Image src="/scene/day.webp" alt="" {...shared} className="h-auto w-full dark:hidden" />
			<Image src="/scene/night.webp" alt="" {...shared} className="hidden h-auto w-full dark:block" />
		</div>
	)
}
