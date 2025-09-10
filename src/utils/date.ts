import { ContentType } from '@/types/post.types';

export const formatDate = (date: string | Date): string => {
  const d = new Date(date);
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  }).format(d);
};

export const isSameDay = (date1: string | Date, date2: string | Date): boolean => {
  const d1 = new Date(date1);
  const d2 = new Date(date2);
  return (
    d1.getFullYear() === d2.getFullYear() &&
    d1.getMonth() === d2.getMonth() &&
    d1.getDate() === d2.getDate()
  );
};

export const getColorForContentType = (contentType: ContentType): string => {
  switch (contentType) {
    case 'blog':
      return 'bg-purple-600 hover:bg-purple-700';
    case 'instagram':
      return 'bg-pink-600 hover:bg-pink-700';
    case 'facebook':
      return 'bg-blue-600 hover:bg-blue-700';
    default:
      return 'bg-gray-600 hover:bg-gray-700';
  }
};
