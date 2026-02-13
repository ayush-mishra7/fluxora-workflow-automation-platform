import React, { useState } from 'react';
import { Zap, Twitter, Github, Linkedin, Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from './Button';

export const Footer: React.FC = () => {
    const [email, setEmail] = useState('');
    const [subscribed, setSubscribed] = useState(false);

    const handleSubscribe = (e: React.FormEvent) => {
        e.preventDefault();
        if (!email || !/\S+@\S+\.\S+/.test(email)) return;

        // Simulate API call
        setTimeout(() => {
            setSubscribed(true);
            localStorage.setItem('newsletter_subscribed', 'true');
        }, 600);
    };

    return (
        <footer className="bg-slate-900 border-t border-slate-800 pt-16 pb-8 text-slate-400">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 mb-12">
                    <div className="col-span-2 lg:col-span-2">
                        <div className="flex items-center gap-2 mb-6">
                            <div className="p-1.5 bg-primary-600 rounded-lg text-white">
                                <Zap size={20} fill="currentColor" />
                            </div>
                            <span className="text-xl font-bold text-white">Fluxora</span>
                        </div>
                        <p className="text-slate-400 max-w-sm mb-6">
                            Fluxora is the leading workflow automation platform for developers. Build, test, and ship automation without the headache.
                        </p>
                        <div className="flex gap-4">
                            {['Twitter', 'Github', 'Linkedin'].map((platform, i) => (
                                <div key={i} className="relative group">
                                    <a href="#" className="hover:text-white transition-colors block">
                                        {platform === 'Twitter' && <Twitter size={20} />}
                                        {platform === 'Github' && <Github size={20} />}
                                        {platform === 'Linkedin' && <Linkedin size={20} />}
                                    </a>
                                    <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 px-2 py-1 bg-slate-800 text-xs text-white rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                                        Coming Soon
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h4 className="text-white font-semibold mb-6">Product</h4>
                        <ul className="space-y-4 text-sm">
                            <li><Link to="/features" className="hover:text-primary-400 transition-colors">Features</Link></li>
                            <li><Link to="/integrations" className="hover:text-primary-400 transition-colors">Integrations</Link></li>
                            <li><Link to="/pricing" className="hover:text-primary-400 transition-colors">Pricing</Link></li>
                            <li><Link to="/safety" className="hover:text-primary-400 transition-colors">Safety</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-semibold mb-6">Resources</h4>
                        <ul className="space-y-4 text-sm">
                            <li><Link to="/docs" className="hover:text-primary-400 transition-colors">Documentation</Link></li>
                            <li><Link to="/api-reference" className="hover:text-primary-400 transition-colors">API Reference</Link></li>
                            <li><Link to="/community" className="hover:text-primary-400 transition-colors">Community</Link></li>
                            <li><Link to="/blog" className="hover:text-primary-400 transition-colors">Blog</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-semibold mb-6">Stay Updated</h4>
                        <form onSubmit={handleSubscribe} className="flex flex-col gap-2">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                disabled={subscribed}
                                className="bg-slate-800 border-slate-700 text-white rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 disabled:opacity-50"
                            />
                            <button
                                type="submit"
                                disabled={subscribed}
                                className={`rounded-lg px-4 py-2 text-sm font-medium transition-all flex items-center justify-center gap-2 ${subscribed
                                    ? 'bg-green-600 text-white cursor-default'
                                    : 'bg-primary-600 hover:bg-primary-700 text-white'
                                    }`}
                            >
                                {subscribed ? <><Check size={16} /> Subscribed</> : 'Subscribe'}
                            </button>
                        </form>
                    </div>
                </div>

                <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
                    <p>© 2026 Fluxora Inc. All rights reserved.</p>
                    <div className="flex gap-8">
                        <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
                        <Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
                        <Link to="/cookies" className="hover:text-white transition-colors">Cookie Settings</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};
