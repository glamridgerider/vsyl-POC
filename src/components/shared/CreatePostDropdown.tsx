import { useState, useRef, useEffect } from 'react';
import { ContentType } from '@/types/post.types';
import Button from '../shared/Button';
import './CreatePostDropdown.css';

interface CreatePostDropdownProps {
  onSelect: (contentType: ContentType) => void;
}

const CreatePostDropdown = ({ onSelect }: CreatePostDropdownProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const contentTypes: { type: ContentType; label: string; icon: string; description: string; color: string; bgColor: string }[] = [
    { 
      type: 'blog', 
      label: 'Blog Post', 
      icon: '📝', 
      description: 'Create a detailed blog article',
      color: 'group-hover:text-purple-700',
      bgColor: 'hover:bg-purple-50'
    },
    { 
      type: 'instagram', 
      label: 'Instagram Post', 
      icon: '📸', 
      description: 'Share photos with captions',
      color: 'group-hover:text-pink-600',
      bgColor: 'hover:bg-pink-50'
    },
    { 
      type: 'facebook', 
      label: 'Facebook Post', 
      icon: '👥', 
      description: 'Connect with your audience',
      color: 'group-hover:text-blue-600',
      bgColor: 'hover:bg-blue-50'
    },
  ];

  return (
    <div className="relative" ref={dropdownRef}>
      <Button
        variant="primary"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 pr-3 min-w-[160px] justify-between shadow-sm"
      >
        <span>Create New Post</span>
        <svg
          className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </Button>

      {isOpen && (
        <div 
          className="absolute right-0 mt-2 w-72 rounded-lg shadow-lg bg-white ring-1 ring-black ring-opacity-5 z-50 overflow-hidden transform opacity-100 scale-100 dropdown-animation"
        >
          <div className="py-2" role="menu">
            {contentTypes.map(({ type, label, icon, description, color, bgColor }) => (
              <button
                key={type}
                onClick={() => {
                  onSelect(type);
                  setIsOpen(false);
                }}
                className={`w-full text-left px-4 py-3 text-sm ${bgColor} transition-all duration-150 flex items-start gap-3 group border-l-2 border-transparent hover:border-l-2 hover:border-l-accent`}
                role="menuitem"
              >
                <span className={`text-xl transition-transform duration-150 ${color}`}>
                  {icon}
                </span>
                <div>
                  <div className="font-medium text-gray-800">{label}</div>
                  <div className="text-xs text-gray-500 mt-0.5">{description}</div>
                </div>
              </button>
            ))}
            <div className="border-t border-gray-100 mt-1">
              <div className="px-4 py-3 opacity-75 cursor-not-allowed bg-gray-50">
                <div className="flex items-start gap-3">
                  <span className="text-xl text-gray-400">🤖</span>
                  <div>
                    <div className="font-medium text-gray-400">AI Ideation</div>
                    <div className="text-xs text-gray-400 mt-0.5">Coming Soon</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CreatePostDropdown;
