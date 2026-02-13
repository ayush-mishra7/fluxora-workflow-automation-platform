import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock, User } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { blogPosts } from '../data/blogPosts';

export const BlogPostPage: React.FC = () => {
    const { slug } = useParams<{ slug: string }>();
    const post = blogPosts.find(p => p.id === slug);

    // If post not found, redirect to blog index or show 404. 
    // For now, redirecting to blog list makes sense or showing a simple "Not Found" state.
    if (!post) {
        return <Navigate to="/blog" replace />;
    }

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-900">
            <Navbar />

            <main className="flex-1 py-12 md:py-20 animate-in fade-in duration-500">
                <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Back Link */}
                    <Link to="/blog" className="inline-flex items-center text-slate-500 hover:text-primary-600 font-medium mb-8 transition-colors group">
                        <ArrowLeft size={20} className="mr-2 group-hover:-translate-x-1 transition-transform" />
                        Back to Blog
                    </Link>

                    {/* Header */}
                    <header className="mb-10">
                        <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500 mb-6">
                            <span className="flex items-center gap-1 bg-white border border-slate-200 px-3 py-1 rounded-full shadow-sm">
                                <Calendar size={14} className="text-primary-500" /> {post.date}
                            </span>
                            <span className="flex items-center gap-1 bg-white border border-slate-200 px-3 py-1 rounded-full shadow-sm">
                                <Clock size={14} className="text-primary-500" /> {post.readTime}
                            </span>
                        </div>

                        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-8 leading-tight">
                            {post.title}
                        </h1>

                        <div className="flex items-center gap-4 border-b border-slate-200 pb-10">
                            <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-indigo-600 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-md">
                                {post.author.charAt(0)}
                            </div>
                            <div>
                                <div className="font-bold text-slate-900">{post.author}</div>
                                <div className="text-slate-500 text-sm">{post.authorRole}</div>
                            </div>
                        </div>
                    </header>

                    {/* Content */}
                    <div className="prose prose-lg prose-slate max-w-none prose-headings:font-bold prose-headings:text-slate-900 prose-p:leading-relaxed prose-a:text-primary-600 prose-a:no-underline hover:prose-a:underline prose-img:rounded-xl prose-img:shadow-lg">
                        {post.content}
                    </div>

                    {/* CTA */}
                    <div className="mt-16 bg-slate-900 rounded-2xl p-8 md:p-12 text-center text-white shadow-xl shadow-slate-900/20">
                        <h3 className="text-2xl font-bold mb-4">Ready to try Fluxora?</h3>
                        <p className="text-slate-400 mb-8 max-w-lg mx-auto">Start building powerful workflows today. No credit card required.</p>
                        <Link to="/auth?mode=signup" className="inline-block bg-primary-600 hover:bg-primary-500 text-white font-bold py-3 px-8 rounded-lg transition-colors shadow-lg shadow-primary-600/30">
                            Get Started Free
                        </Link>
                    </div>
                </article>
            </main>

            <Footer />
        </div>
    );
};
