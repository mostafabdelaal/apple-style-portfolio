import type { BlogPost } from '../types/portfolio';

export const recentPosts: BlogPost[] = [
  {
    title: 'Building Scalable Web Applications',
    excerpt: 'Learn about the best practices for building scalable and maintainable web applications...',
    date: '2024-02-15',
    readTime: '5 min',
    category: 'Development',
  },
  {
    title: 'The Future of AI in Software Development',
    excerpt: 'Exploring how artificial intelligence is transforming the way we write and maintain code...',
    date: '2024-02-10',
    readTime: '4 min',
    category: 'AI',
  },
];

export const postHref = (post: BlogPost) => `/blog/${post.title.toLowerCase().replace(/\s+/g, '-')}`;
