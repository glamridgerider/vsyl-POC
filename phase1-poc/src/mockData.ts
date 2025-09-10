// Mock data for posts covering Blog, Instagram, Facebook, Draft, and Published
// Used for UI/UX demonstration only

export type PostStatus = 'Draft' | 'Published';
export type ContentType = 'Blog' | 'Instagram' | 'Facebook';

export interface Post {
  postID: string;
  postStatus: PostStatus;
  postTitle: string;
  postSubTitle?: string;
  postCategory?: string;
  postImage?: string;
  postBody: string;
  postPublishDate: string; // ISO string
  contentType: ContentType;
}

export const mockPosts: Post[] = [
  {
    postID: '1',
    postStatus: 'Draft',
    postTitle: 'How to Use Tailwind CSS in 2025',
    postSubTitle: 'A modern approach',
    postCategory: 'reflexiónes sobre la vida',
    postImage: 'https://placehold.co/600x400',
    postBody: 'This is a draft blog post body.',
    postPublishDate: '2025-07-10T10:00:00Z',
    contentType: 'Blog',
  },
  {
    postID: '2',
    postStatus: 'Published',
    postTitle: 'Instagram Summer Campaign',
    postSubTitle: 'Summer vibes',
    postImage: 'https://placehold.co/400x400',
    postBody: 'Instagram post body with a lot of emojis! 🌞🌴',
    postPublishDate: '2025-07-05T12:00:00Z',
    contentType: 'Instagram',
  },
  {
    postID: '3',
    postStatus: 'Published',
    postTitle: 'Facebook Launch Event',
    postSubTitle: 'Join us live!',
    postImage: 'https://placehold.co/400x400',
    postBody: 'Facebook event details and more.',
    postPublishDate: '2025-07-15T18:00:00Z',
    contentType: 'Facebook',
  },
  {
    postID: '4',
    postStatus: 'Draft',
    postTitle: 'Second Blog Post',
    postSubTitle: 'Thoughts and musings',
    postCategory: 'salvaje y libre',
    postImage: 'https://placehold.co/600x400',
    postBody: 'Another draft blog post body.',
    postPublishDate: '2025-07-20T09:00:00Z',
    contentType: 'Blog',
  },
];

export const blogCategories = [
  'salvaje y libre',
  'reflexiónes sobre la vida',
  'tecnología',
  'viajes',
];
