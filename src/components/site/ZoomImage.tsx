'use client'

import { ExternalLink, Maximize2, X } from 'lucide-react'
import Image from 'next/image'
import { useRef } from 'react'

type Props = { src: string; alt: string; width: number; height: number; sizes: string }

const action = 'inline-flex min-h-11 cursor-pointer items-center gap-2 border border-foreground/25 bg-background px-4 text-sm font-medium text-foreground hover:border-foreground'

/** A preview that opens large on the same page, with a separate link for a new tab */
export default function ZoomImage({ src, alt, width, height, sizes }: Props) {
	const dialog = useRef<HTMLDialogElement>(null)

	return (
		<>
			<button
				type="button"
				onClick={() => dialog.current?.showModal()}
				aria-label={`Enlarge image: ${alt}`}
				className="group/image relative block w-full cursor-zoom-in overflow-hidden rounded-lg border border-grid"
			>
				<Image src={src} alt={alt} width={width} height={height} sizes={sizes} className="h-auto w-full" />
				<span className="absolute bottom-2 left-2 flex items-center gap-1.5 bg-background/90 px-2 py-1 text-xs opacity-80 transition-opacity group-hover/image:opacity-100">
					<Maximize2 size={12} aria-hidden="true" />
					View larger
				</span>
			</button>

			{/* Any click closes it, and Escape does natively. The image is lazy, so it only loads once the dialog opens */}
			{/* biome-ignore lint/a11y/useKeyWithClickEvents: Escape and the Close button cover the keyboard */}
			<dialog ref={dialog} aria-label={alt} onClick={() => dialog.current?.close()} className="cursor-zoom-out m-auto max-h-none max-w-none bg-transparent p-0 backdrop:bg-black/80">
				<div className="mb-3 flex justify-end gap-2">
					<a href={src} target="_blank" rel="noopener" className={action}>
						<ExternalLink size={14} aria-hidden="true" />
						Open in new tab
					</a>
					<button type="button" className={action}>
						<X size={14} aria-hidden="true" />
						Close
					</button>
				</div>
				{/* A set width fills the screen on sharp displays too, and stops the buttons jumping as the image loads */}
				<Image src={src} alt={alt} width={width} height={height} sizes="95vw" style={{ width: `min(95vw, ${width}px, (100dvh - 6rem) * ${width / height})` }} className="h-auto" />
			</dialog>
		</>
	)
}
