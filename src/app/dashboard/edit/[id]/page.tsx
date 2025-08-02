'use client';

import Layout from '@/components/Layout';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import ReactMarkdown from 'react-markdown';

export default function EditSnippet({ params }: { params: Promise<{ id: string }> }) {
  const [title, setTitle] = useState('');
  const [language, setLanguage] = useState('');
  const [category, setCategory] = useState('');
  const [code, setCode] = useState('');
  const [githubLink, setGithubLink] = useState('');
  const [markdownContent, setMarkdownContent] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showMarkdownPreview, setShowMarkdownPreview] = useState(false);
  const [snippetId, setSnippetId] = useState<string>('');

  const router = useRouter();

  useEffect(() => {
    const initializeSnippet = async () => {
      const resolvedParams = await params;
      const { id } = resolvedParams;
      setSnippetId(id);

      const fetchSnippet = async () => {
        try {
          const res = await fetch(`/api/snippets/${id}`);
          const data = await res.json();
          if (data.success) {
            const { title, language, category, code, githubLink, markdownContent } = data.data;
            setTitle(title);
            setLanguage(language);
            setCategory(category);
            setCode(code);
            setGithubLink(githubLink || '');
            setMarkdownContent(markdownContent || '');
          } else {
            setError('Failed to load snippet');
          }
        } catch (error) {
          console.error('Error fetching snippet:', error);
          setError('Failed to load snippet');
        }
      };

      fetchSnippet();
    };

    initializeSnippet();
  }, [params]);

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (!title || !language || !category || !code) {
      setError('Please fill in all required fields.');
      setLoading(false);
      return;
    }

    try {
      const res = await fetch(`/api/snippets/${snippetId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title,
          language,
          category,
          code,
          githubLink: githubLink || undefined,
          markdownContent: markdownContent || undefined,
        }),
      });

      const data = await res.json();

      if (data.success) {
        router.push('/dashboard');
      } else {
        setError(data.error || 'Failed to update snippet.');
      }
    } catch (error) {
      console.error('Error updating snippet:', error);
      setError('Failed to update snippet.');
    } finally {
      setLoading(false);
    }
  };

  const formVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 },
  };

  return (
    <Layout>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="max-w-4xl mx-auto"
      >
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-cyber font-bold text-cyber-pink mb-2">
            ⚙️ Edit Snippet
          </h1>
          <div className="h-px bg-gradient-to-r from-cyber-pink via-cyber-blue to-cyber-green"></div>
          <p className="text-cyber-blue/80 font-mono text-sm mt-2">
            Modify the details of your code snippet
          </p>
        </motion.div>

        {/* Error Display */}
        {error && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-red-900/30 border border-red-500/50 rounded-lg p-4 mb-6 backdrop-blur-sm"
          >
            <div className="flex items-center space-x-2">
              <span className="text-red-400 text-xl">⚠️</span>
              <p className="text-red-300 font-mono text-sm">{error}</p>
            </div>
          </motion.div>
        )}

        {/* Form */}
        <motion.div
          variants={formVariants}
          initial="hidden"
          animate="visible"
          className="bg-cyber-gray/30 backdrop-blur-sm rounded-xl border border-cyber-blue/20 p-8"
        >
          <form onSubmit={handleUpdate} className="space-y-6">
            {/* Basic Info Grid */}
            <div className="grid md:grid-cols-2 gap-6">
              <motion.div variants={itemVariants}>
                <label className="block text-cyber-blue text-sm font-mono font-bold mb-2">
                  📝 Title *
                </label>
                <input
                  type="text"
                  placeholder="Enter snippet title..."
                  className="w-full px-4 py-3 bg-cyber-darker/80 text-white rounded-lg border border-cyber-blue/30 focus:border-cyber-pink focus:ring-2 focus:ring-cyber-pink/20 transition-all font-mono"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </motion.div>

              <motion.div variants={itemVariants}>
                <label className="block text-cyber-blue text-sm font-mono font-bold mb-2">
                  💻 Language *
                </label>
                <input
                  type="text"
                  placeholder="e.g., JavaScript, Python, Go..."
                  className="w-full px-4 py-3 bg-cyber-darker/80 text-white rounded-lg border border-cyber-blue/30 focus:border-cyber-pink focus:ring-2 focus:ring-cyber-pink/20 transition-all font-mono"
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  required
                />
              </motion.div>
            </div>

            <motion.div variants={itemVariants}>
              <label className="block text-cyber-blue text-sm font-mono font-bold mb-2">
                🏷️ Category *
              </label>
              <input
                type="text"
                placeholder="e.g., Algorithm, Utility, Framework..."
                className="w-full px-4 py-3 bg-cyber-darker/80 text-white rounded-lg border border-cyber-blue/30 focus:border-cyber-pink focus:ring-2 focus:ring-cyber-pink/20 transition-all font-mono"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                required
              />
            </motion.div>

            {/* Code Section */}
            <motion.div variants={itemVariants}>
              <label className="block text-cyber-blue text-sm font-mono font-bold mb-2">
                ⚡ Code *
              </label>
              <textarea
                placeholder="Paste your code here..."
                className="w-full h-64 px-4 py-3 bg-cyber-darker/80 text-white rounded-lg border border-cyber-blue/30 focus:border-cyber-pink focus:ring-2 focus:ring-cyber-pink/20 transition-all font-mono text-sm leading-relaxed resize-y"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                required
              />
            </motion.div>

            {/* Optional Fields */}
            <motion.div variants={itemVariants}>
              <label className="block text-cyber-blue text-sm font-mono font-bold mb-2">
                🔗 GitHub Link (Optional)
              </label>
              <input
                type="url"
                placeholder="https://github.com/user/repo"
                className="w-full px-4 py-3 bg-cyber-darker/80 text-white rounded-lg border border-cyber-blue/30 focus:border-cyber-pink focus:ring-2 focus:ring-cyber-pink/20 transition-all font-mono"
                value={githubLink}
                onChange={(e) => setGithubLink(e.target.value)}
              />
            </motion.div>

            {/* Markdown Section */}
            <motion.div variants={itemVariants}>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-cyber-blue text-sm font-mono font-bold">
                  📄 Markdown Documentation (Optional)
                </label>
                {markdownContent && (
                  <button
                    type="button"
                    onClick={() => setShowMarkdownPreview(!showMarkdownPreview)}
                    className="px-3 py-1 text-xs font-mono bg-cyber-purple/20 text-cyber-purple border border-cyber-purple/30 rounded-md hover:bg-cyber-purple/30 transition-colors"
                  >
                    {showMarkdownPreview ? '📝 Edit' : '👁️ Preview'}
                  </button>
                )}
              </div>

              {!showMarkdownPreview ? (
                <textarea
                  placeholder="# Documentation\n\nDescribe your code snippet here...\n\n## Usage\n\n```javascript\n// Example usage\n```"
                  className="w-full h-32 px-4 py-3 bg-cyber-darker/80 text-white rounded-lg border border-cyber-blue/30 focus:border-cyber-pink focus:ring-2 focus:ring-cyber-pink/20 transition-all font-mono text-sm leading-relaxed resize-y"
                  value={markdownContent}
                  onChange={(e) => setMarkdownContent(e.target.value)}
                />
              ) : (
                <div className="w-full min-h-32 px-4 py-3 bg-cyber-darker/80 text-white rounded-lg border border-cyber-blue/30 font-mono text-sm leading-relaxed overflow-auto max-h-64">
                  <div className="prose prose-invert max-w-none">
                    <ReactMarkdown>
                      {markdownContent || '_No content to preview_'}
                    </ReactMarkdown>
                  </div>
                </div>
              )}
            </motion.div>

            {/* Submit Button */}
            <motion.div
              variants={itemVariants}
              className="flex items-center justify-between pt-6 border-t border-cyber-blue/20"
            >
              <motion.button
                type="button"
                onClick={() => router.push('/dashboard')}
                className="px-6 py-3 text-cyber-blue border border-cyber-blue/30 rounded-lg hover:bg-cyber-blue/10 transition-colors font-mono font-medium"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                ← Cancel
              </motion.button>

              <motion.button
                type="submit"
                disabled={loading}
                className={`px-8 py-3 rounded-lg font-mono font-bold transition-all ${
                  loading
                    ? 'bg-cyber-gray text-gray-400 cursor-not-allowed'
                    : 'bg-gradient-to-r from-cyber-pink to-cyber-blue text-white hover:shadow-cyber-lg'
                }`}
                whileHover={!loading ? { scale: 1.05 } : {}}
                whileTap={!loading ? { scale: 0.95 } : {}}
              >
                {loading ? (
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 border-2 border-gray-400 border-t-transparent rounded-full animate-spin"></div>
                    <span>Updating...</span>
                  </div>
                ) : (
                  <div className="flex items-center space-x-2">
                    <span>🔄</span>
                    <span>Update Snippet</span>
                  </div>
                )}
              </motion.button>
            </motion.div>
          </form>
        </motion.div>
      </motion.div>
    </Layout>
  );
}

