import { collection, config, fields, singleton } from '@keystatic/core'
import { BLOG_CATEGORIES, type BlogCategory } from '@/configs/blog.config'

const categoryOptions = Object.entries(BLOG_CATEGORIES).map(([value, label]) => ({ value: value as BlogCategory, label }))

const cleanFilename = (name: string) => {
	const dot = name.lastIndexOf('.')
	const base = name
		.slice(0, dot)
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-|-$/g, '')
	return `${base || 'photo'}${name.slice(dot).toLowerCase()}`
}

const body = (folder: string) =>
	fields.mdx({
		label: 'Your writing',
		extension: 'md',
		options: {
			// The title is the only h1 on the page
			heading: [2, 3, 4],
			image: {
				directory: `public${folder}`,
				publicPath: `${folder}/`,
				transformFilename: cleanFilename,
				schema: {
					alt: fields.text({ label: 'Describe the photo', description: 'For Google and for people who cannot see it' }),
					title: fields.text({ label: 'Caption', description: 'Optional. Shown under the photo' }),
				},
			},
		},
	})

const cover = (folder: string) => ({
	cover: fields.image({ label: 'Cover photo', description: 'Optional', directory: `public${folder}`, publicPath: `${folder}/` }),
	coverAlt: fields.text({ label: 'Describe the cover photo', description: 'For Google and for people who cannot see it' }),
})

const draft = fields.checkbox({ label: 'Draft', description: 'Untick when you are ready to publish', defaultValue: true })

export default config({
	storage: { kind: 'local' },
	ui: { brand: { name: 'Trishit' }, navigation: { Blog: ['posts'], 'My Life page': ['life', 'chapters'] } },
	collections: {
		posts: collection({
			label: 'Posts',
			slugField: 'title',
			path: 'content/blog/*',
			format: { contentField: 'content' },
			entryLayout: 'content',
			previewUrl: '/blog/{slug}',
			columns: ['date', 'draft'],
			schema: {
				title: fields.slug({ name: { label: 'Title', validation: { length: { min: 1 } } }, slug: { label: 'Link', description: 'trishit.dev/blog/this-part. Do not change it after publishing' } }),
				content: body('/blog'),
				description: fields.text({ label: 'Short summary', description: 'Shown on the blog and on Google. Left empty, the start of your post is used', multiline: true }),
				date: fields.date({ label: 'Date', defaultValue: { kind: 'today' }, validation: { isRequired: true } }),
				category: fields.select({ label: 'Category', options: categoryOptions, defaultValue: 'life' }),
				...cover('/blog'),
				when: fields.text({ label: 'When did it happen?', description: 'For old memories, like "Summer 2009"' }),
				tags: fields.array(fields.text({ label: 'Tag' }), { label: 'Tags', itemLabel: props => props.value }),
				updated: fields.date({ label: 'Last updated', description: 'Set it only after a big change' }),
				draft,
			},
		}),
		chapters: collection({
			label: 'Chapters',
			slugField: 'title',
			path: 'content/life/chapters/*',
			format: { contentField: 'content' },
			entryLayout: 'content',
			columns: ['order', 'draft'],
			schema: {
				title: fields.slug({ name: { label: 'Title', validation: { length: { min: 1 } } } }),
				content: body('/life'),
				when: fields.text({ label: 'When', description: 'Like "2003 – 2015"' }),
				order: fields.integer({ label: 'Position on the page', defaultValue: 10, validation: { isRequired: true } }),
				draft,
			},
		}),
	},
	singletons: {
		life: singleton({
			label: 'Opening letter',
			path: 'content/life/intro',
			format: { contentField: 'content' },
			entryLayout: 'content',
			previewUrl: '/life',
			schema: {
				title: fields.text({ label: 'Title', validation: { length: { min: 1 } } }),
				content: body('/life'),
				description: fields.text({ label: 'Short summary', multiline: true, validation: { length: { min: 1 } } }),
				...cover('/life'),
				draft,
			},
		}),
	},
})
