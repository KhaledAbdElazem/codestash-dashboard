'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import Layout from '@/components/Layout';

interface Snippet {
  _id: string;
  title: string;
  language: string;
  category: string;
  createdAt: string;
  updatedAt: string;
}

export default function Dashboard() {
  const [snippets, setSnippets] = useState<Snippet[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchSnippets = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/snippets');
      const data = await res.json();
      if (data.success) {
        setSnippets(data.data);
      } else {
        setError(data.error || 'Failed to fetch snippets');
      }
    } catch (error) {
      console.error('Error fetching snippets:', error);
      setError('Failed to fetch snippets');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string, title: string) => {
    if (!confirm(`Are you sure you want to delete "${title}"?`)) {
      return;
    }

    try {
      const res = await fetch(`/api/snippets/${id}`, {
        method: 'DELETE',
      });
      const data = await res.json();
      if (data.success) {
        setSnippets(snippets.filter(snippet => snippet._id !== id));
      } else {
        alert('Failed to delete snippet: ' + data.error);
      }
    } catch (error) {
      console.error('Error deleting snippet:', error);
      alert('Failed to delete snippet');
    }
  };

  useEffect(() => {
    fetchSnippets();
  }, []);

  return (
    <Layout>
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <motion.h1
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-3xl font-cyber font-bold text-cyber-blue"
          >
            Code Repository Dashboard
          </motion.h1>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="text-sm font-mono text-cyber-green"
          >
            {snippets.length} snippets total
          </motion.div>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="h-px bg-gradient-to-r from-cyber-blue via-cyber-purple to-cyber-pink mt-4"
        />
      </div>

      {loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12"
        >
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-2 border-cyber-blue border-t-transparent"></div>
          <p className="mt-4 text-cyber-blue font-mono">Loading snippets...</p>
        </motion.div>
      )}

      {error && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-red-900/20 border border-red-500/30 rounded-lg p-4 mb-6"
        >
          <p className="text-red-400 font-mono">Error: {error}</p>
          <button
            onClick={fetchSnippets}
            className="mt-2 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 font-mono text-sm"
          >
            Retry
          </button>
        </motion.div>
      )}

      {!loading && !error && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-cyber-gray/50 rounded-lg border border-cyber-blue/20 overflow-hidden"
        >
          {snippets.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-6xl mb-4 text-cyber-blue/30">📝</div>
              <h3 className="text-xl font-cyber text-cyber-blue mb-2">No snippets yet</h3>
              <p className="text-gray-400 font-mono mb-6">Start by creating your first code snippet</p>
              <Link
                href="/dashboard/add"
                className="inline-flex items-center px-6 py-3 bg-cyber-blue text-cyber-dark font-mono font-bold rounded-lg hover:bg-cyber-green transition-colors"
              >
                ➕ Add First Snippet
              </Link>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead className="bg-cyber-darker border-b border-cyber-blue/20">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-mono font-bold text-cyber-blue uppercase tracking-wider">
                      Title
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-mono font-bold text-cyber-blue uppercase tracking-wider">
                      Language
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-mono font-bold text-cyber-blue uppercase tracking-wider">
                      Category
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-mono font-bold text-cyber-blue uppercase tracking-wider">
                      Created
                    </th>
                    <th className="px-6 py-4 text-right text-xs font-mono font-bold text-cyber-blue uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-cyber-gray/30">
                  {snippets.map((snippet, index) => (
                    <motion.tr
                      key={snippet._id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="hover:bg-cyber-light-gray/30 transition-colors duration-200"
                    >
                      <td className="px-6 py-4 text-sm font-mono font-medium text-white">
                        <div className="max-w-xs truncate">{snippet.title}</div>
                      </td>
                      <td className="px-6 py-4 text-sm font-mono text-gray-300">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-cyber-blue/20 text-cyber-blue border border-cyber-blue/30">
                          {snippet.language}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm font-mono text-gray-300">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-cyber-purple/20 text-cyber-purple border border-cyber-purple/30">
                          {snippet.category}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm font-mono text-gray-400">
                        {new Date(snippet.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 text-right text-sm font-medium space-x-3">
                        <Link
                          href={`/dashboard/edit/${snippet._id}`}
                          className="inline-flex items-center px-3 py-1 text-xs font-mono font-medium text-cyber-blue hover:text-cyber-green border border-cyber-blue/30 hover:border-cyber-green/30 rounded-md transition-colors"
                        >
                          ✏️ Edit
                        </Link>
                        <button
                          onClick={() => handleDelete(snippet._id, snippet.title)}
                          className="inline-flex items-center px-3 py-1 text-xs font-mono font-medium text-red-400 hover:text-red-300 border border-red-400/30 hover:border-red-300/30 rounded-md transition-colors"
                        >
                          🗑️ Delete
                        </button>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </motion.div>
      )}
    </Layout>
  );
}

