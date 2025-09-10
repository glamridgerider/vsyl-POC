import { useState } from 'react';
import { Post, ContentType, BlogPost, InstagramPost, FacebookPost, BLOG_CATEGORIES, BlogCategory } from '@/types/post.types';
import { validatePost } from '@/utils/validation';
import Modal from '@/components/shared/Modal';
import Button from '@/components/shared/Button';
import Input from '@/components/shared/Input';

interface PostEditModalProps {
  post?: Post;
  onClose: () => void;
  onSave: (post: Omit<Post, 'id' | 'lastModified'>) => void;
  initialContentType?: ContentType;
}

interface FormData {
  title: string;
  subtitle: string;
  status: 'draft' | 'published';
  publishDate: string;
  contentType: ContentType;
  imageUrl: string;
  body: string;
  category?: BlogCategory;
}

const PostEditModal = ({ post, onClose, onSave, initialContentType }: PostEditModalProps) => {
  const [formData, setFormData] = useState<FormData>(() => ({
    title: post?.title || '',
    subtitle: post?.subtitle || '',
    status: post?.status || 'draft',
    publishDate: post?.publishDate || new Date().toISOString().split('T')[0],
    contentType: post?.contentType || initialContentType || 'blog',
    imageUrl: post?.imageUrl || '',
    body: post && 'body' in post ? post.body : '',
    category: post?.contentType === 'blog' ? (post as BlogPost).category : BLOG_CATEGORIES[0],
  }));

  const [errors, setErrors] = useState<string[]>([]);
  const [contentType, setContentType] = useState<ContentType>(post?.contentType || initialContentType || 'blog');

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleContentTypeChange = (type: ContentType) => {
    setContentType(type);
    setFormData(prev => ({
      ...prev,
      contentType: type,
      body: '',
      category: type === 'blog' ? BLOG_CATEGORIES[0] : undefined,
    }));
  };

  const handleSaveClick = (isPublishing: boolean) => {
    const validationErrors = validatePost(formData, { isPublishing });
    setErrors(validationErrors);

    if (validationErrors.length === 0) {
      const status = isPublishing ? 'published' as const : 'draft' as const;
      const basePostData = {
        ...formData,
        status,
      };

      // Type-specific data shaping
      if (contentType === 'blog' && formData.category) {
        const blogPost: Omit<BlogPost, 'id' | 'lastModified'> = {
          ...basePostData,
          contentType: 'blog',
          category: formData.category,
        };
        onSave(blogPost);
      } else if (contentType === 'instagram') {
        const instaPost: Omit<InstagramPost, 'id' | 'lastModified'> = {
          ...basePostData,
          contentType: 'instagram',
        };
        onSave(instaPost);
      } else {
        const fbPost: Omit<FacebookPost, 'id' | 'lastModified'> = {
          ...basePostData,
          contentType: 'facebook',
        };
        onSave(fbPost);
      }
      onClose();
    }
  };

  return (
    <Modal 
      isOpen={true}
      title={post ? 'Edit Post' : 'Create New Post'}
      onClose={onClose}
    >
      <div className="p-6">
        {!post && (
          <div className="mb-4">
            <label className="block text-sm font-medium mb-2">Content Type</label>
            <select
              value={contentType}
              onChange={(e) => handleContentTypeChange(e.target.value as ContentType)}
              className="w-full p-2 border rounded"
            >
              <option value="blog">Blog Post</option>
              <option value="instagram">Instagram Post</option>
              <option value="facebook">Facebook Post</option>
            </select>
          </div>
        )}

        <Input
          label="Title"
          value={formData.title}
          onChange={(e) => handleInputChange('title', e.target.value)}
          required
        />

        <Input
          label="Subtitle"
          value={formData.subtitle}
          onChange={(e) => handleInputChange('subtitle', e.target.value)}
          required
        />

        <Input
          type="datetime-local"
          label="Publish Date"
          value={formData.publishDate}
          onChange={(e) => handleInputChange('publishDate', e.target.value)}
          required
        />

        <Input
          type="file"
          label="Image"
          accept="image/*"
          onChange={(e) => {
            const file = (e.target as HTMLInputElement).files?.[0];
            if (file) {
              // In a real app, this would upload to Sanity.io and get a URL back
              const fakeUrl = URL.createObjectURL(file);
              handleInputChange('imageUrl', fakeUrl);
            }
          }}
          required
        />

        {contentType === 'blog' && (
          <>
            <div className="mb-4">
              <label className="block text-sm font-medium mb-2">Category</label>
              <select
                value={formData.category}
                onChange={(e) => handleInputChange('category', e.target.value)}
                className="w-full p-2 border rounded"
                required
              >
                {BLOG_CATEGORIES.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium mb-2">Content</label>
              <textarea
                value={formData.body}
                onChange={(e) => handleInputChange('body', e.target.value)}
                className="w-full p-2 border rounded min-h-[200px]"
                required
              />
            </div>
          </>
        )}

        {contentType === 'instagram' && (
          <div className="mb-4">
            <label className="block text-sm font-medium mb-2">Caption</label>
            <textarea
              value={formData.body}
              onChange={(e) => handleInputChange('body', e.target.value)}
              className="w-full p-2 border rounded"
              maxLength={2200}
              required
            />
            <div className="text-sm text-gray-500 mt-1">
              {formData.body.length}/2200 characters
            </div>
          </div>
        )}

        {contentType === 'facebook' && (
          <div className="mb-4">
            <label className="block text-sm font-medium mb-2">Post Content</label>
            <textarea
              value={formData.body}
              onChange={(e) => handleInputChange('body', e.target.value)}
              className="w-full p-2 border rounded"
              maxLength={63206}
              required
            />
            <div className="text-sm text-gray-500 mt-1">
              {formData.body.length}/63206 characters
            </div>
          </div>
        )}

        {errors.length > 0 && (
          <div className="mb-4 p-3 bg-red-100 text-red-700 rounded">
            {errors.map((error, index) => (
              <div key={index}>{error}</div>
            ))}
          </div>
        )}

        <div className="flex justify-end gap-2">
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button
            variant="ghost"
            onClick={() => handleSaveClick(false)}
          >
            Save as Draft
          </Button>
          <Button
            variant="primary"
            onClick={() => handleSaveClick(true)}
          >
            Publish
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default PostEditModal;
