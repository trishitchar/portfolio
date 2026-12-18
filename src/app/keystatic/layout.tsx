import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import KeystaticApp from './keystatic'

export const metadata: Metadata = { title: 'Write', robots: { index: false, follow: false } }

/** The editor saves to files on this computer, so it only exists in `pnpm dev` */
export default function EditorLayout() {
	if (process.env.NODE_ENV !== 'development') notFound()
	return <KeystaticApp />
}
