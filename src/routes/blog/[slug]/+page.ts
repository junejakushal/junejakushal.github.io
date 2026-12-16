import { error } from '@sveltejs/kit';
import { getPost, getPosts } from '$lib/posts';

export function load({ params }) {
	const post = getPost(params.slug);

	if (!post) {
		throw error(404, 'Post not found');
	}

	return post;
}

export function entries() {
	return getPosts().map(({ slug }) => ({ slug }));
}
