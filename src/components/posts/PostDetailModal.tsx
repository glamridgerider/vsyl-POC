import { useState } from 'react';
import { Post, BlogPost, InstagramPost, FacebookPost } from '@/types/post.types';
import { usePost } from '@/contexts/PostContext';
import { formatDate } from '@/utils/date';
import Modal from '@/components/shared/Modal';
import Button from '@/components/shared/Button';
import PostEditModal from '@/components/posts/PostEditModal';

interface PostDetailModalProps {
  post: Post;
  onClose: () => void;
}

const DeleteConfirmationModal = ({ onConfirm, onCancel }: { onConfirm: () => void; onCancel: () => void }) => (
  <Modal
    isOpen={true}
    title="Confirm Delete"
    onClose={onCancel}
  >
    <div className="p-6">
      <p className="mb-6">Are you sure you want to delete this post? This action cannot be undone.</p>
      <div className="flex justify-end gap-2">
        <Button variant="ghost" onClick={onCancel}>Cancel</Button>
        <Button variant="danger" onClick={onConfirm}>Delete</Button>
      </div>
    </div>
  </Modal>
);

const PostDetailModal = ({ post, onClose }: PostDetailModalProps) => {
  const { deletePost } = usePost();
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const handleDelete = () => {
    deletePost(post.id);
    onClose();
    setShowDeleteConfirm(false);
  };

  if (showEditModal) {
    return (
      <PostEditModal
        post={post}
        onClose={() => setShowEditModal(false)}
        onSave={() => {
          setShowEditModal(false);
          onClose();
        }}
      />
    );
  }

  if (showDeleteConfirm) {
    return (
      <DeleteConfirmationModal
        onConfirm={handleDelete}
        onCancel={() => setShowDeleteConfirm(false)}
      />
    );
  }

  const renderPostContent = () => {
    switch (post.contentType) {
      case 'blog': {
        const blogPost = post as BlogPost;
        return (
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-gray-600">
              <span className="font-medium">Category:</span>
              <span className="px-2 py-1 bg-gray-100 rounded-full text-sm">
                {blogPost.category}
              </span>
            </div>
            {blogPost.imageUrl && (
              <div className="my-4">
                <img
                  src={blogPost.imageUrl}
                  alt={blogPost.title}
                  className="max-w-full h-auto rounded-lg shadow-md"
                />
              </div>
            )}
            <div className="prose max-w-none">
              {blogPost.body}
            </div>
          </div>
        );
      }
      case 'instagram': {
        const instaPost = post as InstagramPost;
        return (
          <div className="space-y-4">
            {instaPost.imageUrl && (
              <div className="aspect-square w-full max-w-lg mx-auto overflow-hidden rounded-lg shadow-md">
                <img
                  src={instaPost.imageUrl}
                  alt={instaPost.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            <div className="text-gray-800 whitespace-pre-wrap">
              {instaPost.body}
            </div>
            <div className="text-sm text-gray-500">
              {instaPost.body.length}/2200 characters
            </div>
          </div>
        );
      }
      case 'facebook': {
        const fbPost = post as FacebookPost;
        return (
          <div className="space-y-4">
            {fbPost.imageUrl && (
              <div className="my-4">
                <img
                  src={fbPost.imageUrl}
                  alt={fbPost.title}
                  className="max-w-full h-auto rounded-lg shadow-md"
                />
              </div>
            )}
            <div className="text-gray-800 whitespace-pre-wrap">
              {fbPost.body}
            </div>
            <div className="text-sm text-gray-500">
              {fbPost.body.length}/63206 characters
            </div>
          </div>
        );
      }
      default:
        return null;
    }
  };

  return (
    <Modal
      isOpen={true}
      title={post.title}
      onClose={onClose}
    >
      <div className="p-6">
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <span className={`px-2 py-1 rounded text-sm ${
                post.status === 'published' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
              }`}>
                {post.status.charAt(0).toUpperCase() + post.status.slice(1)}
              </span>
              <span className={`px-2 py-1 rounded text-sm ${
                post.contentType === 'blog' ? 'bg-purple-100 text-purple-800' :
                post.contentType === 'instagram' ? 'bg-pink-100 text-pink-800' :
                'bg-blue-100 text-blue-800'
              }`}>
                {post.contentType.charAt(0).toUpperCase() + post.contentType.slice(1)}
              </span>
            </div>
            <span className="text-gray-500">
              {formatDate(post.publishDate)}
            </span>
          </div>
          
          <h3 className="text-xl font-semibold mb-2">{post.subtitle}</h3>
          
          {renderPostContent()}
        </div>

        <div className="flex justify-end gap-2">
          <Button variant="ghost" onClick={onClose}>
            Close
          </Button>
          <Button variant="primary" onClick={() => setShowEditModal(true)}>
            Edit
          </Button>
          <Button variant="danger" onClick={() => setShowDeleteConfirm(true)}>
            Delete
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default PostDetailModal;
