import { makeRouteHandler } from '@keystatic/next/route-handler'
import sharp from 'sharp'
import config from '../../../../../keystatic.config'

const handler = makeRouteHandler({ config })
const isDev = process.env.NODE_ENV === 'development'
const notFound = () => new Response(null, { status: 404 })

type Update = { additions: { path: string; contents: string }[] }

/** Turns, shrinks and re-encodes a photo. This also drops its metadata, such as the GPS location */
async function cleanPhoto(contents: string) {
	const photo = await sharp(Buffer.from(contents, 'base64')).rotate().resize(2000, 2000, { fit: 'inside', withoutEnlargement: true }).toBuffer()
	return photo.toString('base64')
}

export const GET = (request: Request) => (isDev ? handler.GET(request) : notFound())

export async function POST(request: Request) {
	if (!isDev) return notFound()
	if (!new URL(request.url).pathname.endsWith('/update')) return handler.POST(request)

	const update: Update = await request.json()
	const additions = await Promise.all(update.additions.map(async file => (/\.(jpe?g|png|webp|avif)$/i.test(file.path) ? { ...file, contents: await cleanPhoto(file.contents) } : file)))
	return handler.POST(new Request(request.url, { method: 'POST', headers: request.headers, body: JSON.stringify({ ...update, additions }) }))
}
