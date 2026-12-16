import adapter from '@sveltejs/adapter-static';
import { mdsvex } from 'mdsvex';
import { parse as parseToml } from 'smol-toml';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	extensions: ['.svelte', '.md', '.mdx'],
	preprocess: [
		mdsvex({
			extensions: ['.md', '.mdx'],
			frontmatter: {
				type: 'toml',
				marker: '+',
				parse: parseToml,
			},
		}),
	],
	kit: {
		adapter: adapter({
			fallback: '404.html'
		})
	}
};

export default config;
