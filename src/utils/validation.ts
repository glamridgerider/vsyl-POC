import { Post, BlogPost, InstagramPost, FacebookPost, BLOG_CATEGORIES } from '../types/post.types';

export const CONTENT_TYPE_LIMITS = {
  instagram: {
    body: 2200 // Instagram caption limit
  },
  facebook: {
    body: 63206 // Facebook post limit
  }
} as const;

interface ValidationOptions {
  isPublishing: boolean;
}

export const validatePost = (post: Partial<Post>, options: ValidationOptions): string[] => {
  const { isPublishing } = options;
  const errors: string[] = [];

  // Fields required for both Draft and Publish
  if (!post.publishDate?.trim()) {
    errors.push('Publish date is required');
  }

  // Additional validations for Publishing
  if (isPublishing) {
    if (!post.title?.trim()) {
      errors.push('Title is required');
    }
    if (!post.subtitle?.trim()) {
      errors.push('Subtitle is required');
    }
    if (!post.imageUrl?.trim()) {
      errors.push('Image is required');
    }
  }

  // Content type specific validations
  if (post.contentType) {
    switch (post.contentType) {
      case 'blog': {
        const blogPost = post as Partial<BlogPost>;
        if (isPublishing) {
          if (!blogPost.body?.trim()) {
            errors.push('Blog content is required');
          }
          if (!blogPost.category) {
            errors.push('Category is required');
          } else if (!BLOG_CATEGORIES.includes(blogPost.category)) {
            errors.push('Invalid category selected');
          }
        }
        break;
      }

      case 'instagram': {
        const instaPost = post as Partial<InstagramPost>;
        if (isPublishing && !instaPost.body?.trim()) {
          errors.push('Caption is required');
        }
        if (instaPost.body && instaPost.body.length > CONTENT_TYPE_LIMITS.instagram.body) {
          errors.push(`Instagram caption must not exceed ${CONTENT_TYPE_LIMITS.instagram.body} characters`);
        }
        break;
      }

      case 'facebook': {
        const fbPost = post as Partial<FacebookPost>;
        if (isPublishing && !fbPost.body?.trim()) {
          errors.push('Post content is required');
        }
        if (fbPost.body && fbPost.body.length > CONTENT_TYPE_LIMITS.facebook.body) {
          errors.push(`Facebook post must not exceed ${CONTENT_TYPE_LIMITS.facebook.body} characters`);
        }
        break;
      }
    }
  }

  return errors;
};
