import Link from 'next/link'
import PageFrame from '@/components/site/PageFrame'
import PageHeader from '@/components/site/PageHeader'

export default function NotFound() {
	return (
		<PageFrame>
			<PageHeader title="Nothing built here">This page doesn&rsquo;t exist, or it moved.</PageHeader>
			<Link href="/" className="text-sm text-link hover:underline">
				Back to the home page
			</Link>
		</PageFrame>
	)
}
