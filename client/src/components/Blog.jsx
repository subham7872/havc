import React from 'react';
import { BLOG_POSTS } from '../constants';

export const Blog = () => {
  return (
    <section id="blog" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16">
          <div className="space-y-4">
            <div className="inline-block py-1 px-4 bg-orange-50 text-orange-700 rounded-full text-xs font-bold uppercase tracking-widest">
              HVAC Tips
            </div>
            <h2 className="text-2xl font-black text-blue-900">NYC Climate Guide</h2>
            <p className="text-slate-500 max-w-xl">Stay informed on how to maintain your systems and save on energy bills in the city.</p>
          </div>
          <button className="bg-blue-900 text-white px-8 py-4 rounded-xl font-bold shadow-lg hover:bg-blue-800 transition-colors">
            Read All Articles
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {BLOG_POSTS.map((post) => (
            <div key={post.id} className="group cursor-pointer">
              <div className="aspect-[16/9] rounded-3xl overflow-hidden mb-6 relative">
                <img src={post.image} alt={post.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
                  <span className="text-white font-bold flex items-center gap-2">
                    Read Story
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-4 text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">
                <span>{post.date}</span>
                <span className="w-1 h-1 bg-slate-200 rounded-full"></span>
                <span className="text-orange-500">HVAC Insights</span>
              </div>
              <h3 className="text-xl font-black text-blue-900 mb-4 group-hover:text-orange-500 transition-colors">
                {post.title}
              </h3>
              <p className="text-slate-500 line-clamp-2 leading-relaxed">
                {post.excerpt}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

