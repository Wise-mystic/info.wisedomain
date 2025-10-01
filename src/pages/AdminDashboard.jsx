import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';
import { supabase } from '@/lib/customSupabaseClient';
import { Loader2, ServerCrash, Inbox, ChevronDown, ChevronUp, Link as LinkIcon } from 'lucide-react';

const renderValue = (key, value) => {
  if (typeof value === 'string' && value.startsWith('http')) {
    return (
      <a href={value} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline flex items-center gap-1">
        <LinkIcon className="w-3 h-3" />
        View File
      </a>
    );
  }
  if (Array.isArray(value)) {
    return (
      <ul className="list-disc list-inside pl-2 space-y-1">
        {value.map((item, index) => (
          <li key={index}>
            {typeof item === 'object' && item.url ? (
              <a href={item.url} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline flex items-center gap-1">
                <LinkIcon className="w-3 h-3" />
                {item.name || 'View File'}
              </a>
            ) : (
              JSON.stringify(item)
            )}
          </li>
        ))}
      </ul>
    );
  }
  if (typeof value === 'object' && value !== null) {
    return <pre className="bg-gray-100/50 p-2 rounded-md text-xs whitespace-pre-wrap break-words">{JSON.stringify(value, null, 2)}</pre>;
  }
  return String(value);
};

const SectionDisplay = ({ title, data }) => {
  if (!data || Object.keys(data).length === 0) return null;

  return (
    <div className="mb-6">
      <h3 className="text-xl font-semibold text-gray-700 border-b pb-2 mb-3">{title}</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
        {Object.entries(data).map(([key, value]) => (
          <div key={key}>
            <p className="font-medium text-gray-500 capitalize">{key.replace(/([A-Z])/g, ' $1')}</p>
            <div className="text-gray-800">{renderValue(key, value)}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

const AdminDashboard = () => {
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [expandedId, setExpandedId] = useState(null);

  useEffect(() => {
    const fetchSubmissions = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from('form_submissions')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        setError('Failed to fetch submissions. Please try again.');
        console.error(error);
      } else {
        setSubmissions(data);
      }
      setLoading(false);
    };

    fetchSubmissions();
  }, []);

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const renderContent = () => {
    if (loading) {
      return (
        <div className="flex flex-col items-center justify-center text-center p-10">
          <Loader2 className="w-12 h-12 animate-spin text-blue-500 mb-4" />
          <p className="text-lg text-gray-600">Loading submissions...</p>
        </div>
      );
    }

    if (error) {
      return (
        <div className="flex flex-col items-center justify-center text-center p-10 glass-effect rounded-2xl">
          <ServerCrash className="w-12 h-12 text-red-500 mb-4" />
          <p className="text-lg text-red-600">{error}</p>
        </div>
      );
    }

    if (submissions.length === 0) {
      return (
        <div className="flex flex-col items-center justify-center text-center p-10 glass-effect rounded-2xl">
          <Inbox className="w-12 h-12 text-gray-400 mb-4" />
          <p className="text-lg text-gray-500">No submissions yet.</p>
          <p className="text-sm text-gray-400">Check back later!</p>
        </div>
      );
    }

    return (
      <div className="space-y-4">
        {submissions.map((submission) => (
          <div key={submission.id} className="glass-effect rounded-xl shadow-lg overflow-hidden">
            <button
              onClick={() => toggleExpand(submission.id)}
              className="w-full flex justify-between items-center p-4 text-left"
            >
              <div className="flex-1">
                <p className="font-bold text-lg text-gray-800">
                  {submission.form_data?.general?.churchName || 'Unnamed Submission'}
                </p>
                <p className="text-sm text-gray-500">
                  Submitted on: {new Date(submission.created_at).toLocaleString()}
                </p>
              </div>
              {expandedId === submission.id ? (
                <ChevronUp className="w-6 h-6 text-blue-500" />
              ) : (
                <ChevronDown className="w-6 h-6 text-gray-500" />
              )}
            </button>
            <AnimatePresence>
              {expandedId === submission.id && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <div className="p-6 border-t border-gray-200/50">
                    <SectionDisplay title="General Information" data={submission.form_data.general} />
                    <SectionDisplay title="Pages & Content" data={submission.form_data.pages} />
                    <SectionDisplay title="Design & Branding" data={submission.form_data.design} />
                    <SectionDisplay title="Features & Functions" data={submission.form_data.features} />
                    <SectionDisplay title="Technical Setup" data={submission.form_data.technical} />
                    <SectionDisplay title="Content & Media" data={submission.form_data.content} />
                    <SectionDisplay title="Maintenance & Growth" data={submission.form_data.maintenance} />
                    <SectionDisplay title="Timeline & Budget" data={submission.form_data.timeline} />
                    <SectionDisplay title="Legal & Permissions" data={submission.form_data.legal} />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    );
  };

  return (
    <>
      <Helmet>
        <title>Admin Dashboard - Submissions</title>
        <meta name="description" content="View all client form submissions." />
      </Helmet>
      <div className="min-h-screen p-4 sm:p-6 md:p-8">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
              Admin Dashboard
            </h1>
            <p className="text-lg text-gray-600 mt-2">
              Here are all the form submissions from your clients.
            </p>
          </motion.div>
          {renderContent()}
        </div>
      </div>
    </>
  );
};

export default AdminDashboard;