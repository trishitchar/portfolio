import type { ReactNode } from 'react'

/** The dotted background, soft color orbs and grid lines that every page shares. `plain` drops the colors and dots, for reading */
export default function PageFrame({ children, className = '', plain = false }: { children: ReactNode; className?: string; plain?: boolean }) {
	return (
		<main className={`relative overflow-hidden ${className}`}>
			{!plain && (
				<>
					<div className="gradient-orb gradient-orb-1" />
					<div className="gradient-orb gradient-orb-2" />
					<div className="fixed inset-0 grid-background pointer-events-none z-0" />
				</>
			)}
			<div className="relative z-10">
				<section className="grid-section p-4 md:p-8">{children}</section>
				<div className="h-px bg-grid" />
			</div>
		</main>
	)
}
