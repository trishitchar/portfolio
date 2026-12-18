import Link from 'next/link'

/** Opens the writing editor. Only rendered in `pnpm dev`, never on the live site */
export default function EditLink({ to, children = 'Edit' }: { to: string; children?: string }) {
	if (process.env.NODE_ENV !== 'development') return null
	return (
		<Link href={`/keystatic/${to}`} className="inline-flex min-h-11 items-center px-2 text-sm font-normal text-muted-foreground hover:text-foreground">
			{children}
		</Link>
	)
}
