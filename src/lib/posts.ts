import type { Component } from 'svelte';

export interface PostMetadata {
	title?: string;
	date?: string;
	description?: string;
	pinned?: boolean;
	draft?: boolean;
}

export interface PostModule {
	default: Component;
	metadata?: PostMetadata;
}

export interface PostSummary {
	slug: string;
	title: string;
	date: string;
	description: string;
	pinned: boolean;
	draft: boolean;
}

const postModules = import.meta.glob<PostModule>(['/src/posts/*.md', '/src/posts/*.mdx'], {
	eager: true
});

function pathToSlug(path: string): string {
	return path.split('/').pop()!.replace(/\.mdx?$/, '');
}

function isVisible(metadata?: PostMetadata): boolean {
	return import.meta.env.DEV || !metadata?.draft;
}

export function getPosts(): PostSummary[] {
	return Object.entries(postModules)
		.filter(([, mod]) => isVisible(mod.metadata))
		.map(([path, mod]) => {
			const slug = pathToSlug(path);
			return {
				slug,
				title: mod.metadata?.title ?? slug,
				date: mod.metadata?.date ?? '',
				description: mod.metadata?.description ?? '',
				pinned: mod.metadata?.pinned ?? false,
				draft: mod.metadata?.draft ?? false
			};
		})
		.sort((a, b) => {
			if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
			return a.date < b.date ? 1 : -1;
		});
}

export function getPost(slug: string) {
	const mod = postModules[`/src/posts/${slug}.md`] ?? postModules[`/src/posts/${slug}.mdx`];

	if (!mod || !isVisible(mod.metadata)) {
		return null;
	}

	return {
		content: mod.default,
		title: mod.metadata?.title ?? slug,
		date: mod.metadata?.date ?? '',
		description: mod.metadata?.description ?? ''
	};
}

export function formatDate(date: string): string {
	return new Date(date).toLocaleDateString('en-US', {
		year: 'numeric',
		month: 'long',
		day: 'numeric'
	});
}
