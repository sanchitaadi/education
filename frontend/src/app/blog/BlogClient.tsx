'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, BookOpen, Clock, Newspaper, Search, X } from 'lucide-react';
import { BLOG_CATEGORIES, BLOG_POSTS, type BlogPostItem } from '@/data/blogData';
import { v2Api } from '@/lib/api';

export const BlogClient: React.FC = () => {
  const [posts, setPosts] = useState<BlogPostItem[]>(BLOG_POSTS);
  const [category, setCategory] = useState<string>('All');
  const [query, setQuery] = useState('');
  const [activePost, setActivePost] = useState<BlogPostItem | null>(null);

  useEffect(() => {
    v2Api.getBlogs().then((res) => {
      if (res.success && Array.isArray(res.blogs) && res.blogs.length > 0) {
        setPosts(res.blogs as BlogPostItem[]);
      }
    });
  }, []);

  const filtered = useMemo(() => {
    return posts.filter((p) => {
      if (category !== 'All' && p.category !== category) return false;
      if (query.trim()) {
        const hay = `${p.title} ${p.category} ${p.excerpt}`.toLowerCase();
        if (!hay.includes(query.toLowerCase())) return false;
      }
      return true;
    });
  }, [posts, category, query]);

  return (
    <section className="py-16 md:py-24 bg-[#F7F5F0] text-[#0A1128]">
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        {/* Filter & Search Bar */}
        <div className="rounded-3xl bg-white border border-[#0A1128]/10 p-5 sm:p-7 shadow-xs mb-10 space-y-5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-xl">
              <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <label htmlFor="blog-search" className="sr-only">
                Search exam updates and articles
              </label>
              <input
                id="blog-search"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search NEET, CUET, Class 10 streams, CLAT, NMC norms..."
                className="w-full pl-11 pr-4 py-3 rounded-2xl bg-[#F7F5F0] border border-[#0A1128]/12 text-sm text-[#0A1128] focus:border-[#0A1128]"
              />
            </div>
            <span className="text-xs font-semibold text-slate-600">
              {filtered.length} {filtered.length === 1 ? 'Guide' : 'Guides'} Available
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {BLOG_CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold cursor-pointer border transition-all ${
                    active
                      ? 'bg-[#0A1128] text-[#F4B942] border-[#0A1128]'
                      : 'bg-[#F7F5F0] text-[#0A1128]/80 border-[#0A1128]/12 hover:border-[#0A1128]/35'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Articles Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((post) => (
            <article
              key={post.id}
              className="rounded-3xl bg-white border border-[#0A1128]/10 hover:border-[#2EC4B6] p-6 sm:p-7 shadow-xs flex flex-col justify-between transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="px-3 py-1 rounded-full bg-[#0A1128] text-[#F4B942] text-[11px] font-semibold">
                    {post.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                    <Clock className="w-3.5 h-3.5 text-[#0F766E]" />
                    {post.readTime}
                  </span>
                </div>
                <h2 className="font-heading text-xl font-bold text-[#0A1128] leading-snug">
                  {post.title}
                </h2>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">{post.excerpt}</p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#0A1128]/8 flex items-center justify-between text-xs">
                <span className="text-[#0F766E] font-semibold">{post.updatedLabel}</span>
                <button
                  type="button"
                  onClick={() => setActivePost(post)}
                  className="inline-flex items-center gap-1.5 font-bold text-[#0A1128] hover:text-[#0F766E] cursor-pointer"
                >
                  <span>Read Guide</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="rounded-3xl bg-white border border-[#0A1128]/10 p-12 text-center">
            <Newspaper className="w-8 h-8 text-[#F4B942] mx-auto mb-3" />
            <p className="font-heading text-xl font-bold">No matching guides found.</p>
          </div>
        )}
      </div>

      {/* Accessible In-Page Article Reader Modal */}
      {activePost && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-modal-title"
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-[#0A1128]/80 backdrop-blur-md"
        >
          <div className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-3xl bg-white text-[#0A1128] p-7 sm:p-10 shadow-2xl border border-[#F4B942]/40">
            <button
              type="button"
              onClick={() => setActivePost(null)}
              aria-label="Close article reader"
              className="absolute top-5 right-5 w-9 h-9 rounded-full bg-[#F7F5F0] hover:bg-[#0A1128] hover:text-white flex items-center justify-center cursor-pointer transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <span className="inline-block px-3 py-1 rounded-full bg-[#0A1128] text-[#F4B942] text-xs font-semibold mb-4">
              {activePost.category} • {activePost.readTime}
            </span>
            <h2
              id="article-modal-title"
              className="font-heading text-2xl sm:text-3xl font-bold leading-snug pr-8"
            >
              {activePost.title}
            </h2>

            <div className="mt-6 space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
              {activePost.content.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="mt-8 pt-5 border-t border-[#0A1128]/10 flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
                <BookOpen className="w-4 h-4 text-[#0F766E]" />
                Always verify live dates on official exam authority portals.
              </span>
              <Link
                href="/contact"
                onClick={() => setActivePost(null)}
                className="px-5 py-2.5 rounded-full bg-[#0A1128] text-[#F4B942] text-xs font-bold"
              >
                Ask a Counsellor
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
