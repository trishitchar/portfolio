import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'

export default function BackLink({ href, children }: { href: string; children: string }) {
	return (
		<Link href={href} className="inline-flex min-h-11 items-center gap-2 border border-foreground/25 px-4 text-sm font-medium text-foreground hover:border-foreground">
			<ArrowLeft className="size-4" aria-hidden />
			{children}
		</Link>
	)
}
