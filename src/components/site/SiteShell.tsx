'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { ReactNode } from 'react'
import { GlobalClickListener } from '@/components/GlobalClickListener'
import RightSide from '@/components/RightSide'

/** The name, menu and click sound around every page, except the writing editor */
export default function SiteShell({ children, showLife }: { children: ReactNode; showLife: boolean }) {
	if (usePathname().startsWith('/keystatic')) return children

	return (
		<>
			<GlobalClickListener />
			<Link href="/" aria-label="Trishit Char Home">
				<span className="fixed top-3 left-3 sm:left-4 md:top-5 md:left-5 z-50 text-xs sm:text-sm min-[90rem]:text-base font-light hover:cursor-pointer hover:underline font-mono" itemProp="name">
					Trishit Char
				</span>
			</Link>
			{/* The equal side spaces hold the name on the left and the menu on the right */}
			<div className="h-full px-2 sm:px-4 pt-14 sm:pt-16 lg:pt-4 lg:px-32 max-w-[86rem] mx-auto">{children}</div>
			<div className="fixed right-2 sm:right-4 top-3 md:right-5 md:top-5 z-50 flex flex-col items-end">
				<RightSide showLife={showLife} />
			</div>
		</>
	)
}
