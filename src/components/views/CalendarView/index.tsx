import { useState } from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import tippy from 'tippy.js';
import 'tippy.js/dist/tippy.css';
import { Post } from '@/types/post.types';
import { usePost } from '@/contexts/PostContext';
import { getColorForContentType } from '@/utils/date';
import PostDetailModal from '@/components/posts/PostDetailModal';
import ContentTypeLegend from './ContentTypeLegend';

const CalendarView = () => {
  const { posts } = usePost();
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);

  const events = posts.map(post => ({
    id: post.id,
    title: post.title,
    start: post.publishDate,
    className: `${getColorForContentType(post.contentType)} text-white cursor-pointer`,
    extendedProps: { post }
  }));

  const handleEventClick = (info: any) => {
    setSelectedPost(info.event.extendedProps.post);
  };

  const handleEventMount = (info: any) => {
    const post = info.event.extendedProps.post as Post;
    tippy(info.el, {
      content: `
        <div class="p-2">
          <div class="font-bold">${post.title}</div>
          <div class="text-sm">${post.subtitle}</div>
          <div class="text-xs mt-1">
            <span class="capitalize">${post.contentType}</span> • 
            <span class="capitalize">${post.status}</span>
          </div>
        </div>
      `,
      allowHTML: true,
      placement: 'top',
      arrow: true,
      theme: 'light-border'
    });
  };

  return (
    <div className="space-y-4">
      <ContentTypeLegend />
      <div className="bg-white rounded-lg shadow p-4">
        <FullCalendar
          plugins={[dayGridPlugin]}
          initialView="dayGridMonth"
          events={events}
          eventClick={handleEventClick}
          eventDidMount={handleEventMount}
          headerToolbar={{
            left: 'prev,next today',
            center: 'title',
            right: ''
          }}
          height="auto"
          eventDisplay="block"
          eventTimeFormat={{
            hour: '2-digit',
            minute: '2-digit',
            meridiem: 'short'
          }}
          dayMaxEvents={true}
          moreLinkClick="popover"
        />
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

export default CalendarView;
