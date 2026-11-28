import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeftIcon, CalendarIcon, UserIcon, ShareIcon } from '@heroicons/react/24/outline';
import { toast } from 'react-toastify';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import TiltCard from '../components/ui/TiltCard';
import CtaBanner from '../components/ui/CtaBanner';
import { blogPosts } from '../data/blog';

export default function BlogPost() {
  const { slug } = useParams();
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="min-h-screen bg-white dark:bg-[#090D1A] flex items-center justify-center">
        <div className="text-center glass-card p-10 rounded-3xl">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Blog post not found
          </h1>
          <Button as={Link} to="/blog">
            Back to Blog
          </Button>
        </div>
      </div>
    );
  }

  const relatedPosts = blogPosts
    .filter((p) => p.id !== post.id && p.tags.some((tag) => post.tags.includes(tag)))
    .slice(0, 3);

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      toast.success('Article link copied to clipboard!');
    }
  };

  return (
    <div className="bg-white dark:bg-[#090D1A] transition-colors">
      {/* Architectural Hero */}
      <section className="relative overflow-hidden py-16 sm:py-20 bg-gradient-to-b from-slate-50/80 via-white to-white dark:from-[#090D1A] dark:via-[#0B1124] dark:to-[#090D1A] border-b border-gray-200/70 dark:border-slate-800/80">
        <div
          className="absolute inset-0 opacity-60 dark:opacity-20 pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(203, 213, 225, 0.6) 1px, transparent 1px), linear-gradient(to bottom, rgba(203, 213, 225, 0.6) 1px, transparent 1px)',
            backgroundSize: '80px 80px',
            WebkitMaskImage: 'radial-gradient(ellipse 75% 75% at 50% 45%, black 42%, transparent 100%)',
            maskImage: 'radial-gradient(ellipse 75% 75% at 50% 45%, black 42%, transparent 100%)'
          }}
        />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <Link
              to="/blog"
              className="inline-flex items-center text-indigo-600 dark:text-teal-400 hover:underline font-semibold mb-6"
            >
              <ArrowLeftIcon className="h-4 w-4 mr-2" />
              Back to Blog
            </Link>

            <div className="flex flex-wrap gap-2 mb-6">
              {post.tags.map((tag) => (
                <Badge key={tag} variant="info">
                  {tag}
                </Badge>
              ))}
            </div>

            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-6">
              {post.title}
            </h1>

            <div className="flex flex-wrap items-center gap-6 text-gray-600 dark:text-gray-300">
              <div className="flex items-center">
                <img
                  src={post.authorImage}
                  alt={post.author}
                  className="w-10 h-10 rounded-full mr-3 ring-2 ring-indigo-500/30"
                />
                <div>
                  <div className="font-semibold">{post.author}</div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">Author</div>
                </div>
              </div>

              <div className="flex items-center text-sm">
                <CalendarIcon className="h-4 w-4 mr-2" />
                <span>
                  {new Date(post.publishedAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </span>
              </div>

              <button
                type="button"
                onClick={handleShare}
                className="flex items-center text-sm px-3.5 py-1.5 rounded-full glass-card hover:text-indigo-600 dark:hover:text-teal-400 transition-colors cursor-pointer"
              >
                <ShareIcon className="h-4 w-4 mr-1.5" />
                Share
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Image */}
      <section className="py-12 bg-[#EEF2FF] dark:bg-[#111936] border-t-2 border-indigo-300/80 dark:border-indigo-500/40">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <TiltCard intensity={4} className="rounded-3xl">
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-96 object-cover rounded-3xl shadow-xl"
            />
          </TiltCard>
        </div>
      </section>

      {/* Article Content */}
      <section className="py-12 bg-white dark:bg-[#070B14] border-t-2 border-teal-300/80 dark:border-teal-500/40">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass-card rounded-3xl p-7 sm:p-10 prose prose-lg dark:prose-invert max-w-none">
            <div dangerouslySetInnerHTML={{ __html: post.content.replace(/\n/g, '<br />') }} />
          </div>
        </div>
      </section>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <section className="py-16 bg-slate-50/70 dark:bg-[#090D1A]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-4">
                Related Articles
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300">
                More insights on similar topics.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {relatedPosts.map((relatedPost, index) => (
                <motion.div
                  key={relatedPost.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  className="h-full"
                >
                  <TiltCard intensity={6} className="h-full rounded-3xl">
                    <div className="glass-card rounded-3xl h-full overflow-hidden group">
                      <img
                        src={relatedPost.image}
                        alt={relatedPost.title}
                        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="p-6">
                        <div className="flex flex-wrap gap-1 mb-3">
                          {relatedPost.tags.slice(0, 2).map((tag) => (
                            <Badge key={tag} variant="default" size="sm">
                              {tag}
                            </Badge>
                          ))}
                        </div>

                        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                          <Link
                            to={`/blog/${relatedPost.slug}`}
                            className="hover:text-indigo-600 dark:hover:text-teal-400 transition-colors"
                          >
                            {relatedPost.title}
                          </Link>
                        </h3>

                        <p className="text-gray-600 dark:text-gray-300 mb-4 text-sm line-clamp-3">
                          {relatedPost.excerpt}
                        </p>

                        <div className="flex items-center text-xs text-gray-500 dark:text-gray-400">
                          <UserIcon className="h-3.5 w-3.5 mr-1" />
                          <span className="mr-4">{relatedPost.author}</span>
                          <CalendarIcon className="h-3.5 w-3.5 mr-1" />
                          <span>{new Date(relatedPost.publishedAt).toLocaleDateString()}</span>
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

      <CtaBanner
        title="Want to Put These Ideas Into Production?"
        description="Talk with our engineers and growth leads about building your next digital system."
        primaryLabel="Start Your Project"
        primaryTo="/contact"
        secondaryLabel="Read More Articles"
        secondaryTo="/blog"
      />
    </div>
  );
}
