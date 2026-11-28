import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CalendarIcon, UserIcon, ArrowRightIcon, ClockIcon } from '@heroicons/react/24/outline';
import { Search } from 'lucide-react';
import { toast } from 'react-toastify';
import Badge from '../components/ui/Badge';
import PageHero from '../components/ui/PageHero';
import TiltCard from '../components/ui/TiltCard';
import { blogPosts, blogTags } from '../data/blog';

function estimateReadTime(content = '') {
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  return `${Math.max(2, Math.ceil(words / 180))} min read`;
}

export default function Blog() {
  const [selectedTag, setSelectedTag] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [newsletterEmail, setNewsletterEmail] = useState('');

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return blogPosts.filter((post) => {
      const matchesTag = selectedTag === 'All' || post.tags.includes(selectedTag);
      const matchesSearch =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.tags.some((t) => t.toLowerCase().includes(q));
      return matchesTag && matchesSearch;
    });
  }, [selectedTag, searchQuery]);

  const featuredPosts = filteredPosts.filter((post) => post.featured);
  const regularPosts = filteredPosts.filter((post) => !post.featured);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!newsletterEmail.trim() || !newsletterEmail.includes('@')) {
      toast.error('Please enter a valid email address.');
      return;
    }
    toast.success('Subscribed! Welcome to Vuronix monthly insights.');
    setNewsletterEmail('');
  };

  return (
    <div className="bg-white dark:bg-[#090D1A] transition-colors">
      <PageHero
        badge="Insights & Playbooks"
        title="Our"
        highlight="Knowledge Hub"
        description="Engineering deep-dives, UX systems, AI workflows, and growth insights from our team of builders."
        stats={[
          { value: `${blogPosts.length}+`, label: 'Published Guides' },
          { value: `${blogTags.length - 1}`, label: 'Topic Areas' },
          { value: 'Monthly', label: 'Fresh Insights' }
        ]}
      />

      {/* Tags Filter + Search */}
      <section className="py-5 sm:py-7 bg-[#EEF2FF] dark:bg-[#111936] border-t-2 border-indigo-300/80 dark:border-indigo-500/40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-3 sm:gap-4">
          <div className="flex flex-wrap justify-center md:justify-start gap-2">
            {blogTags.map((tag) => (
              <button
                key={tag}
                onClick={() => setSelectedTag(tag)}
                className={`px-3.5 py-1.5 sm:px-4 sm:py-2 text-xs font-bold rounded-full transition-all cursor-pointer ${
                  selectedTag === tag
                    ? 'bg-gradient-to-r from-indigo-600 to-teal-500 text-white shadow-sm'
                    : 'glass-card text-gray-700 dark:text-gray-200 hover:border-indigo-400/50'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72 shrink-0">
            <Search className="w-4 h-4 text-indigo-500 absolute left-3.5 top-2.5 sm:top-3 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles..."
              aria-label="Search blog articles"
              className="w-full pl-10 pr-4 py-2 sm:py-2.5 rounded-full glass-card text-xs text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:border-indigo-500"
            />
          </div>
        </div>
      </section>

      {/* Featured Posts */}
      {featuredPosts.length > 0 && (
        <section className="py-10 sm:py-16 bg-white dark:bg-[#070B14] border-t-2 border-teal-300/80 dark:border-teal-500/40">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 dark:text-white mb-5 sm:mb-8">
              Featured Articles
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-7">
              {featuredPosts.map((post, index) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  className={`h-full ${index === 0 && featuredPosts.length % 2 === 1 ? 'lg:col-span-2' : ''}`}
                >
                  <TiltCard intensity={5} className="h-full rounded-3xl">
                    <div
                      className={`glass-card rounded-3xl h-full overflow-hidden group hover:border-indigo-400/60 flex flex-col ${
                        index === 0 && featuredPosts.length % 2 === 1 ? 'lg:grid lg:grid-cols-12' : ''
                      }`}
                    >
                      <div
                        className={`relative overflow-hidden ${
                          index === 0 && featuredPosts.length % 2 === 1
                            ? 'lg:col-span-6 h-60 lg:h-full'
                            : 'h-52'
                        }`}
                      >
                        <img
                          src={post.image}
                          alt={post.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                        <div className="absolute top-3 left-3 flex flex-wrap gap-2">
                          {post.tags.slice(0, 2).map((tag) => (
                            <Badge key={tag} variant="info">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                        <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-black/50 backdrop-blur-md text-white text-[10px] font-bold inline-flex items-center gap-1">
                          <ClockIcon className="w-3 h-3" />
                          {estimateReadTime(post.content)}
                        </span>
                      </div>
                      <div
                        className={`p-6 flex flex-col justify-between ${
                          index === 0 && featuredPosts.length % 2 === 1 ? 'lg:col-span-6 lg:p-8' : 'flex-1'
                        }`}
                      >
                        <div>
                          <h3 className="text-xl font-extrabold text-gray-900 dark:text-white mb-3 line-clamp-2">
                            <Link
                              to={`/blog/${post.slug}`}
                              className="hover:text-indigo-600 dark:hover:text-teal-400 transition-colors"
                            >
                              {post.title}
                            </Link>
                          </h3>

                          <p className="text-gray-600 dark:text-gray-300 mb-5 line-clamp-3 text-sm leading-relaxed">
                            {post.excerpt}
                          </p>
                        </div>

                        <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400 pt-4 border-t border-gray-200/60 dark:border-white/10">
                          <div className="flex items-center">
                            <img
                              src={post.authorImage}
                              alt={post.author}
                              className="w-7 h-7 rounded-full mr-2 ring-2 ring-indigo-500/20"
                            />
                            <span className="font-semibold text-gray-700 dark:text-gray-200">
                              {post.author}
                            </span>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="inline-flex items-center">
                              <CalendarIcon className="h-3.5 w-3.5 mr-1" />
                              {new Date(post.publishedAt).toLocaleDateString()}
                            </span>
                            <Link
                              to={`/blog/${post.slug}`}
                              className="inline-flex items-center font-bold text-indigo-600 dark:text-teal-400 hover:underline"
                            >
                              Read <ArrowRightIcon className="w-3 h-3 ml-1" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </TiltCard>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Regular Posts */}
      <section className="py-16 bg-[#E6FBF7] dark:bg-[#0D212B] border-t-2 border-cyan-300/80 dark:border-cyan-400/40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-extrabold text-gray-900 dark:text-white mb-8">
            Latest Articles
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {regularPosts.map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="h-full"
              >
                <TiltCard intensity={6} className="h-full rounded-3xl">
                  <div className="glass-card rounded-3xl h-full overflow-hidden group hover:border-indigo-400/60 flex flex-col justify-between">
                    <div>
                      <div className="relative h-48 overflow-hidden">
                        <img
                          src={post.image}
                          alt={post.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-black/50 backdrop-blur-md text-white text-[10px] font-bold inline-flex items-center gap-1">
                          <ClockIcon className="w-3 h-3" />
                          {estimateReadTime(post.content)}
                        </span>
                      </div>
                      <div className="p-6">
                        <div className="flex flex-wrap gap-1.5 mb-3">
                          {post.tags.slice(0, 2).map((tag) => (
                            <Badge key={tag} variant="default" size="sm">
                              {tag}
                            </Badge>
                          ))}
                        </div>

                        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 line-clamp-2">
                          <Link
                            to={`/blog/${post.slug}`}
                            className="hover:text-indigo-600 dark:hover:text-teal-400 transition-colors"
                          >
                            {post.title}
                          </Link>
                        </h3>

                        <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-3 text-sm">
                          {post.excerpt}
                        </p>
                      </div>
                    </div>

                    <div className="px-6 pb-6 flex items-center justify-between text-xs text-gray-500 dark:text-gray-400 pt-3 border-t border-gray-200/60 dark:border-white/10">
                      <div className="flex items-center">
                        <UserIcon className="h-3.5 w-3.5 mr-1" />
                        <span>{post.author}</span>
                      </div>
                      <div className="flex items-center">
                        <CalendarIcon className="h-3.5 w-3.5 mr-1" />
                        <span>{new Date(post.publishedAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>

          {filteredPosts.length === 0 && (
            <div className="text-center py-12 glass-card rounded-3xl">
              <p className="text-gray-500 dark:text-gray-400 mb-3">
                No articles match your current filter or search.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedTag('All');
                  setSearchQuery('');
                }}
                className="px-5 py-2 rounded-full bg-indigo-600 text-white text-xs font-bold"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="relative overflow-hidden py-20 bg-gradient-to-r from-indigo-600 via-blue-600 to-teal-500 animate-gradient-x">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
            Stay Updated
          </h2>
          <p className="text-xl text-indigo-100 mb-8">
            Get the latest insights and playbooks delivered to your inbox monthly.
          </p>
          <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              placeholder="Enter your email"
              className="flex-1 px-5 py-3 rounded-full border-0 focus:ring-2 focus:ring-white text-gray-900"
            />
            <button
              type="submit"
              className="btn-sheen relative overflow-hidden px-7 py-3 bg-white text-indigo-700 rounded-full font-extrabold hover:bg-gray-100 transition-all cursor-pointer"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
