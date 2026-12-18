import type { ReactNode } from 'react'

export default function PageHeader({ title, children }: { title: string; children?: ReactNode }) {
	return (
		<header className="mb-6 md:mb-8">
			<h1 className="text-2xl md:text-4xl font-bold mb-2">{title}</h1>
			{children && <p className="text-muted-foreground text-sm md:text-base">{children}</p>}
		</header>
	)
}
