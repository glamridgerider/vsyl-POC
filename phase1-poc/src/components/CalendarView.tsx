import React, { useState } from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import { type Post } from '../mockData';
import PostDetailModal from './PostDetailModal';
import DeleteConfirmModal from './DeleteConfirmModal';
import PostEditModal from './PostEditModal';

// Color map for content types
const typeColors: Record<string, string> = {
  Blog: 'bg-blue-500',
  Instagram: 'bg-pink-500',
  Facebook: 'bg-blue-700',
};

// Legend component
const CalendarLegend = () => (
  <div className="flex gap-4 mb-4">
    <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-blue-500 inline-block" /> Blog</span>
    <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-pink-500 inline-block" /> Instagram</span>
    <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-blue-700 inline-block" /> Facebook</span>
  </div>
);

// Event rendering helper
// Acceptable to use any for eventInfo in this context, but add a ts-expect-error to suppress the error for now
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function renderEventContent(eventInfo: any) {
  const { event } = eventInfo;
  const post = event.extendedProps.post as Post;
  return (
    <div
      className={`truncate px-2 py-1 rounded text-xs text-white ${typeColors[post.contentType]}`}
      title={`${post.postTitle} (${post.postStatus})`}
    >
      {post.postTitle.length > 20 ? post.postTitle.slice(0, 20) + '…' : post.postTitle}
    </div>
  );
}

interface CalendarViewProps {
  posts: Post[];
  setPosts: React.Dispatch<React.SetStateAction<Post[]>>;
}

const CalendarView: React.FC<CalendarViewProps> = ({ posts, setPosts }) => {
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [showDelete, setShowDelete] = useState(false);
  const [showEdit, setShowEdit] = useState(false);
  // Map posts to FullCalendar events
  const events = posts.map(post => ({
    id: post.postID,
    title: post.postTitle,
    start: post.postPublishDate,
    backgroundColor: undefined, // handled in renderEventContent
    borderColor: undefined,
    extendedProps: { post },
  }));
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
      <CalendarLegend />
      <FullCalendar
        plugins={[dayGridPlugin]}
        initialView="dayGridMonth"
        headerToolbar={{
          left: 'prev today next',
          center: 'title',
          right: '',
        }}
        events={events}
        eventContent={renderEventContent}
        height="auto"
        eventClick={info => {
          setSelectedPost(info.event.extendedProps.post as Post);
        }}
      />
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

export default CalendarView;
