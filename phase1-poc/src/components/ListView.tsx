import React, { useState } from 'react';
import { type Post } from '../mockData';
import { format } from 'date-fns';
import PostDetailModal from './PostDetailModal';
import DeleteConfirmModal from './DeleteConfirmModal';
import PostEditModal from './PostEditModal';

const statusOptions = [
  { label: 'All', value: 'all' },
  { label: 'Draft', value: 'Draft' },
  { label: 'Published', value: 'Published' },
];

const typeColors: Record<string, string> = {
  Blog: 'bg-blue-500',
  Instagram: 'bg-pink-500',
  Facebook: 'bg-blue-700',
};

interface ListViewProps {
  posts: Post[];
  setPosts: React.Dispatch<React.SetStateAction<Post[]>>;
}

const ListView: React.FC<ListViewProps> = ({ posts, setPosts }) => {
  const [statusFilter, setStatusFilter] = useState<'all' | 'Draft' | 'Published'>('all');
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [showDelete, setShowDelete] = useState(false);
  const [showEdit, setShowEdit] = useState(false);

  const filteredPosts = posts
    .filter(post => statusFilter === 'all' || post.postStatus === statusFilter)
    .sort((a, b) => new Date(b.postPublishDate).getTime() - new Date(a.postPublishDate).getTime());

  const handleDelete = () => {
    if (selectedPost) {
      setPosts(posts.filter(p => p.postID !== selectedPost.postID));
      setShowDelete(false);
      setSelectedPost(null);
    }
  };
  const handleEdit = (updated: Partial<Post>) => {
    if (selectedPost) {
      setPosts(posts.map(p => p.postID === selectedPost.postID ? { ...p, ...updated } as Post : p));
      setShowEdit(false);
      setSelectedPost(null);
    }
  };
  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold">Posts</h2>
        <div className="flex gap-2">
          {statusOptions.map(opt => (
            <button
              key={opt.value}
              className={`px-3 py-1 rounded text-sm font-medium transition border ${statusFilter === opt.value ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-indigo-600 border-indigo-200'}`}
              onClick={() => setStatusFilter(opt.value as 'all' | 'Draft' | 'Published')}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>
      <ul className="divide-y divide-gray-200 bg-white rounded shadow">
        {filteredPosts.length === 0 && (
          <li className="py-8 text-center text-gray-400">No posts found.</li>
        )}
        {filteredPosts.map(post => (
          <li key={post.postID} className="flex items-center gap-4 px-4 py-3 hover:bg-indigo-50 cursor-pointer" onClick={() => setSelectedPost(post)}>
            <span className={`w-2 h-8 rounded ${typeColors[post.contentType]}`} title={post.contentType}></span>
            <div className="flex-1 min-w-0">
              <div className="font-semibold text-gray-800 truncate">{post.postTitle}</div>
              <div className="text-xs text-gray-500">
                {format(new Date(post.postPublishDate), 'yyyy-MM-dd HH:mm')} &bull; {post.contentType} &bull; {post.postStatus}
              </div>
            </div>
          </li>
        ))}
      </ul>
      {selectedPost && (
        <PostDetailModal
          post={selectedPost}
          onClose={() => setSelectedPost(null)}
          onEdit={() => setShowEdit(true)}
          onDelete={() => setShowDelete(true)}
        />
      )}
      {showDelete && (
        <DeleteConfirmModal
          onDelete={handleDelete}
          onCancel={() => setShowDelete(false)}
        />
      )}
      {showEdit && selectedPost && (
        <PostEditModal
          mode="edit"
          initialPost={selectedPost}
          onSave={handleEdit}
          onCancel={() => setShowEdit(false)}
        />
      )}
    </div>
  );
};

export default ListView;
