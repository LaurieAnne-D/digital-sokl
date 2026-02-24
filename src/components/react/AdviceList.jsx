import React, { useState } from 'react';
import AdviceModal from './AdviceModal';

export default function AdviceList({ articles }) {
    const [selectedArticle, setSelectedArticle] = useState(null);

    return (
        <>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-0 border-t border-l border-ink">
                {articles.map((article) => (
                    <article
                        key={article.id}
                        onClick={() => setSelectedArticle(article)}
                        className="group border-r border-b border-ink bg-white p-8 hover:bg-paper transition-all cursor-pointer relative overflow-hidden flex flex-col"
                    >
                        {/* Hover accent corner */}
                        <div className="absolute top-0 right-0 w-16 h-16 bg-acid transform translate-x-8 -translate-y-8 rotate-45 opacity-0 group-hover:opacity-100 transition-opacity"></div>

                        {/* Header: Category + Date */}
                        <div className="flex justify-between items-start mb-6">
                            <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 border border-gray-200 px-2 py-1">
                                {article.tags[0]}
                            </span>
                            <span className="text-[10px] font-mono text-gray-400">
                                {article.date}
                            </span>
                        </div>

                        {/* Title with optional audio icon */}
                        <h3 className="font-serif text-2xl mb-4 group-hover:text-terracotta transition-colors leading-tight">
                            {article.title}
                            {article.audioSrc && (
                                <i className="fa-solid fa-headphones text-terracotta ml-2 text-lg"></i>
                            )}
                        </h3>

                        {/* Excerpt */}
                        <p className="font-mono text-xs text-gray-600 leading-relaxed mb-6 line-clamp-3 flex-grow">
                            {article.summary}
                        </p>

                        {/* Read link */}
                        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest border-b border-transparent group-hover:border-ink w-max pb-1">
                            Lire l'article
                            <i className="fa-solid fa-arrow-right text-[10px]"></i>
                        </div>
                    </article>
                ))}
            </div>

            <AdviceModal
                article={selectedArticle}
                isOpen={!!selectedArticle}
                onClose={() => setSelectedArticle(null)}
            />
        </>
    );
}
