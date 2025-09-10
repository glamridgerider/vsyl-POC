import { useState } from 'react';
import { Post, PostStatus } from '@/types/post.types';
import { usePost } from '@/contexts/PostContext';
import { formatDate, getColorForContentType } from '@/utils/date';
import PostDetailModal from '@/components/posts/PostDetailModal';
import Button from '@/components/shared/Button';

const ListView = () => {
  const { posts, filterPosts } = usePost();
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [statusFilter, setStatusFilter] = useState<PostStatus | 'all'>('all');

  const filteredPosts = statusFilter === 'all' 
    ? posts 
    : filterPosts(statusFilter);

  const sortedPosts = [...filteredPosts].sort((a, b) => 
    new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime()
  );

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-lg shadow p-4">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-medium">Posts</h2>
          <div className="flex gap-2">
            <Button
              variant={statusFilter === 'all' ? 'primary' : 'ghost'}
              onClick={() => setStatusFilter('all')}
              size="sm"
            >
              All
            </Button>
            <Button
              variant={statusFilter === 'published' ? 'primary' : 'ghost'}
              onClick={() => setStatusFilter('published')}
              size="sm"
            >
              Published
            </Button>
            <Button
              variant={statusFilter === 'draft' ? 'primary' : 'ghost'}
              onClick={() => setStatusFilter('draft')}
              size="sm"
            >
              Drafts
            </Button>
          </div>
        </div>

        <div className="divide-y">
          {sortedPosts.map(post => (
            <div
              key={post.id}
              className="py-4 cursor-pointer hover:bg-gray-50 transition-colors"
              onClick={() => setSelectedPost(post)}
            >
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <h3 className="font-medium">{post.title}</h3>
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <span className="flex items-center gap-1">
                      <div className={`w-2 h-2 rounded-full ${getColorForContentType(post.contentType)}`} />
                      <span className="capitalize">{post.contentType}</span>
                    </span>
                    <span>•</span>
                    <span>{formatDate(post.publishDate)}</span>
                  </div>
                </div>
                <span className={`text-sm capitalize px-2 py-1 rounded ${
                  post.status === 'published' 
                    ? 'bg-green-100 text-green-800'
                    : 'bg-yellow-100 text-yellow-800'
                }`}>
                  {post.status}
                </span>
              </div>
            </div>
          ))}

          {sortedPosts.length === 0 && (
            <div className="py-8 text-center text-gray-500">
              No posts found matching your filters.
            </div>
          )}
        </div>
      </div>

      {selectedPost && (
        <PostDetailModal
          post={selectedPost}
          onClose={() => setSelectedPost(null)}
        />
      )}
    </div>
  );
};

export default ListView;
