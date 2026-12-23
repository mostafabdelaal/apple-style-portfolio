import type { BlogPost } from '../types/portfolio';

export const recentPosts: BlogPost[] = [];

export const postHref = (post: BlogPost) => `/blog/${post.title.toLowerCase().replace(/\s+/g, '-')}`;
