import Button from '../shared/Button';
import { usePost } from '@/contexts/PostContext';
import { useState } from 'react';
import { ContentType } from '@/types/post.types';
import PostEditModal from '@/components/posts/PostEditModal';
import CreatePostDropdown from '../shared/CreatePostDropdown';

const Navigation = () => {
  const { view, setView, addPost } = usePost();
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedContentType, setSelectedContentType] = useState<ContentType>('blog');

  const handleContentTypeSelect = (contentType: ContentType) => {
    setSelectedContentType(contentType);
    setShowCreateModal(true);
  };

  const handleSave = (post: any) => {
    addPost(post);
    setShowCreateModal(false);
  };

  return (
    <>
      <nav className="bg-white border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex gap-2">
              <Button
                variant={view === 'calendar' ? 'primary' : 'ghost'}
                onClick={() => setView('calendar')}
              >
                Calendar View
              </Button>
              <Button
                variant={view === 'list' ? 'primary' : 'ghost'}
                onClick={() => setView('list')}
              >
                List View
              </Button>
            </div>
            <CreatePostDropdown onSelect={handleContentTypeSelect} />
          </div>
        </div>
      </nav>

      {showCreateModal && (
        <PostEditModal
          onClose={() => setShowCreateModal(false)}
          onSave={handleSave}
          post={undefined}
          initialContentType={selectedContentType}
        />
      )}
    </>
  );
};

export default Navigation;
