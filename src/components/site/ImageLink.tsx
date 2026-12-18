import { ExternalLink } from 'lucide-react'
import Image from 'next/image'

type Props = { src: string; alt: string; width: number; height: number; sizes: string }

/** A preview that opens the full-size image in a new tab */
export default function ImageLink({ src, alt, width, height, sizes }: Props) {
	return (
		<a href={src} target="_blank" rel="noopener" aria-label={`Open full image in a new tab: ${alt}`} className="group/image relative block w-full overflow-hidden rounded-lg border border-grid">
			<Image src={src} alt={alt} width={width} height={height} sizes={sizes} className="h-auto w-full" />
			<span className="absolute bottom-2 left-2 flex items-center gap-1.5 bg-background/90 px-2 py-1 text-xs opacity-80 transition-opacity group-hover/image:opacity-100">
				<ExternalLink size={12} aria-hidden="true" />
				Open image
			</span>
		</a>
	)
}
