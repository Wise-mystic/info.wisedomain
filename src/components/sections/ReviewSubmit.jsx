import React from 'react';
import { Button } from '@/components/ui/button';
import { Check, Mail, Loader2 } from 'lucide-react';

const ReviewSubmit = ({ allData, onSubmit, isSubmitting }) => {
  const sections = [
    { title: 'General Information', key: 'general' },
    { title: 'Pages & Content', key: 'pages' },
    { title: 'Design & Branding', key: 'design' },
    { title: 'Features & Functions', key: 'features' },
    { title: 'Technical Setup', key: 'technical' },
    { title: 'Content & Media', key: 'content' },
    { title: 'Maintenance & Growth', key: 'maintenance' },
    { title: 'Timeline & Budget', key: 'timeline' },
    { title: 'Legal & Permissions', key: 'legal' }
  ];

  const renderValue = (value) => {
    if (Array.isArray(value)) {
      return value.join(', ');
    }
    if (typeof value === 'boolean') {
      return value ? 'Yes' : 'No';
    }
    return value || 'Not provided';
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent mb-2">
          Review & Submit
        </h2>
        <p className="text-gray-600">
          Please review all your responses before submitting. You can go back to any section to make changes.
        </p>
      </div>

      <div className="space-y-6">
        {sections.map((section) => {
          const sectionData = allData[section.key] || {};
          const hasData = Object.keys(sectionData).length > 0;

          return (
            <div key={section.key} className="border border-gray-200 rounded-xl p-6 bg-white/50">
              <div className="flex items-center gap-2 mb-4">
                {hasData && (
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                )}
                <h3 className="text-xl font-semibold text-gray-800">{section.title}</h3>
              </div>

              {hasData ? (
                <div className="space-y-2">
                  {Object.entries(sectionData).map(([key, value]) => (
                    <div key={key} className="grid grid-cols-1 md:grid-cols-3 gap-2">
                      <span className="text-sm font-medium text-gray-600 capitalize">
                        {key.replace(/([A-Z])/g, ' $1').trim()}:
                      </span>
                      <span className="text-sm text-gray-800 md:col-span-2">
                        {renderValue(value)}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-gray-400 italic">No information provided</p>
              )}
            </div>
          );
        })}
      </div>

      <div className="pt-6 border-t border-gray-200">
        <Button
          onClick={onSubmit}
          size="lg"
          disabled={isSubmitting}
          className="w-full bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 text-white rounded-full shadow-lg hover:shadow-xl transition-all"
        >
          {isSubmitting ? (
            <Loader2 className="w-5 h-5 mr-2 animate-spin" />
          ) : (
            <Mail className="w-5 h-5 mr-2" />
          )}
          {isSubmitting ? 'Submitting...' : 'Submit Form'}
        </Button>
        <p className="text-xs text-gray-500 text-center mt-3">
          Your responses will be saved and sent to our team for review
        </p>
      </div>
    </div>
  );
};

export default ReviewSubmit;