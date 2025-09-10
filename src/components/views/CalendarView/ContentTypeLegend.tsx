import { getColorForContentType } from '@/utils/date';

const ContentTypeLegend = () => {
  const contentTypes = [
    { type: 'blog', label: 'Blog Post' },
    { type: 'instagram', label: 'Instagram Post' },
    { type: 'facebook', label: 'Facebook Post' },
  ];

  return (
    <div className="bg-white rounded-lg shadow p-4">
      <h3 className="text-sm font-medium text-gray-700 mb-2">Content Types</h3>
      <div className="flex gap-4">
        {contentTypes.map(({ type, label }) => (
          <div key={type} className="flex items-center gap-2">
            <div className={`w-3 h-3 rounded ${getColorForContentType(type)}`} />
            <span className="text-sm text-gray-600">{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ContentTypeLegend;
