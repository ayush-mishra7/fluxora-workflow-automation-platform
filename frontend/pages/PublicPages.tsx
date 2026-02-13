import React from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { Shield, Lock, FileText, Server, Code, Zap, Globe, Cpu, Users, Github } from 'lucide-react';
import { Card } from '../components/Card';

const PageLayout: React.FC<{ title: string; subtitle?: string; children: React.ReactNode }> = ({ title, subtitle, children }) => {
    return (
        <div className="min-h-screen bg-slate-50 flex flex-col">
            <Navbar />
            <div className="flex-1">
                <div className="bg-white border-b border-slate-100 py-16 md:py-24">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">{title}</h1>
                        {subtitle && <p className="text-xl text-slate-600 max-w-2xl mx-auto">{subtitle}</p>}
                    </div>
                </div>
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                    {children}
                </div>
            </div>
            <Footer />
        </div>
    );
};

import { blogPosts } from '../data/blogPosts';
import { Link } from 'react-router-dom';

export const Blog = () => (
    <PageLayout title="Fluxora Blog" subtitle="Insights, tutorials, and news from the team.">
        <div className="grid gap-8">
            {blogPosts.map((post, i) => (
                <Link key={i} to={`/blog/${post.id}`} className="block group">
                    <Card className="hover:shadow-lg transition-all duration-300 border-l-4 border-l-transparent hover:border-l-primary-500 group-hover:-translate-y-1">
                        <div className="flex items-center gap-3 text-sm text-slate-500 mb-3">
                            <span className="font-semibold text-primary-600">{post.date}</span>
                            <span>•</span>
                            <span>{post.readTime}</span>
                        </div>
                        <h2 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-primary-700 transition-colors">{post.title}</h2>
                        <p className="text-slate-600 leading-relaxed mb-4">{post.excerpt}</p>
                        <span className="text-primary-600 font-semibold group-hover:underline">Read Article &rarr;</span>
                    </Card>
                </Link>
            ))}
        </div>
    </PageLayout>
);

export const Community = () => (
    <PageLayout title="Community Hub" subtitle="Connect with thousands of developers building on Fluxora.">
        <div className="grid md:grid-cols-2 gap-6">
            <Card className="text-center p-8">
                <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4"><Users size={24} /></div>
                <h3 className="text-xl font-bold mb-2">Discord Server</h3>
                <p className="text-slate-600 mb-4">Join our active Discord to chat with the team and other users.</p>
                <button className="text-primary-600 font-semibold hover:underline">Join Discord &rarr;</button>
            </Card>
            <Card className="text-center p-8">
                <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4"><Github size={24} /></div>
                <h3 className="text-xl font-bold mb-2">GitHub Discussions</h3>
                <p className="text-slate-600 mb-4">Report bugs, request features, and share your open-source workflows.</p>
                <button className="text-primary-600 font-semibold hover:underline">View on GitHub &rarr;</button>
            </Card>
        </div>
    </PageLayout>
);

export const Docs = () => (
    <PageLayout title="Documentation" subtitle="Everything you need to build with Fluxora.">
        <div className="grid md:grid-cols-2 gap-6">
            {[
                { title: "Quickstart Guide", desc: "Deploy your first workflow in 5 minutes." },
                { title: "Visual Builder", desc: "Learn how to use nodes, edges, and logic gates." },
                { title: "Triggers & Events", desc: "Webhooks, Cron schedules, and API triggers." },
                { title: "SDK Reference", desc: "Javascript, Python, and Go SDK documentation." }
            ].map((item, i) => (
                <Card key={i} className="hover:border-primary-200 transition-colors cursor-pointer">
                    <h3 className="text-lg font-bold text-slate-900 mb-2">{item.title}</h3>
                    <p className="text-slate-600">{item.desc}</p>
                </Card>
            ))}
        </div>
    </PageLayout>
);

export const Features = () => (
    <PageLayout title="Platform Features" subtitle="Powerful tools for modern automation.">
        <div className="grid gap-12">
            {[
                { icon: Zap, title: "Instant Triggers", desc: "Responses in <200ms. Our global edge network ensures your workflows start immediately upon webhook receipt." },
                { icon: Code, title: "Custom Code Nodes", desc: "Write JavaScript or Python directly in the browser. Install npm packages securely and run custom logic." },
                { icon: Server, title: "Serverless Infrastructure", desc: "No servers to provision or patch. We handle the scaling, security, and reliability of the execution engine." }
            ].map((feature, i) => (
                <div key={i} className="flex gap-6 items-start">
                    <div className="p-3 bg-white border border-slate-200 rounded-xl shadow-sm text-primary-600">
                        <feature.icon size={24} />
                    </div>
                    <div>
                        <h3 className="text-xl font-bold text-slate-900 mb-2">{feature.title}</h3>
                        <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
                    </div>
                </div>
            ))}
        </div>
    </PageLayout>
);

export const Integrations = () => {
    const integrations = [
        {
            name: 'Slack',
            icon: <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M5.042 15.123a2.52 2.52 0 1 0 0-5.04 2.52 2.52 0 0 0 0 5.04ZM15.123 15.123a2.52 2.52 0 1 0 0-5.04 2.52 2.52 0 0 0 0 5.04ZM18.906 13.86a2.52 2.52 0 0 1-2.52 2.52h-2.52v-2.52a2.52 2.52 0 0 1 5.04 0ZM13.863 5.042a2.52 2.52 0 1 0-5.04 0 2.52 2.52 0 0 0 5.04 0ZM15.123 8.825a2.52 2.52 0 0 1-2.52-2.52V3.783a2.52 2.52 0 0 1 5.04 0v2.52a2.52 2.52 0 0 1-2.52 2.52ZM10.08 8.825a2.52 2.52 0 0 1 0 5.04H7.56V8.825a2.52 2.52 0 0 1 2.52 0ZM8.825 5.042a2.52 2.52 0 0 1 2.52 2.52v2.52H6.305a2.52 2.52 0 0 1 2.52-5.04ZM13.863 18.906a2.52 2.52 0 1 0 0-5.04 2.52 2.52 0 0 0 0 5.04ZM10.08 15.123a2.52 2.52 0 0 1 2.52 2.52v2.52H7.56a2.52 2.52 0 0 1 2.52-5.04Z" fill="#E01E5A" /><path d="M5.042 15.123a2.52 2.52 0 1 0 0-5.04 2.52 2.52 0 0 0 0 5.04Z" fill="#36C5F0" /><path d="M18.906 13.86a2.52 2.52 0 0 1-2.52 2.52h-2.52v-2.52a2.52 2.52 0 0 1 5.04 0Z" fill="#2EB67D" /><path d="M8.825 5.042a2.52 2.52 0 0 1 2.52 2.52v2.52H6.305a2.52 2.52 0 0 1 2.52-5.04Z" fill="#ECB22E" /></svg>
        },
        {
            name: 'Discord',
            icon: <svg className="w-6 h-6" viewBox="0 0 24 24" fill="#5865F2" xmlns="http://www.w3.org/2000/svg"><path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.419 0 1.334-.956 2.419-2.157 2.419zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.419 0 1.334-.946 2.419-2.157 2.419z" /></svg>
        },
        {
            name: 'Notion',
            icon: <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M4.5 4.125a.375.375 0 0 0-.375.375v13.5c0 1.036.84 1.875 1.875 1.875h13.5a.375.375 0 0 0 .375-.375v-13.5a.375.375 0 0 0-.375-.375h-15Zm9.22 12.59-3.414-6.195v5.337a.858.858 0 1 1-1.716 0V7.81a.855.855 0 0 1 1.29-.738l3.414 6.195V7.811a.858.858 0 0 1 1.716 0v8.046a.858.858 0 0 1-1.29.858Z" /></svg>
        },
        {
            name: 'GitHub',
            icon: <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02a9.56 9.56 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" /></svg>
        },
        {
            name: 'Stripe',
            icon: <svg className="w-6 h-6" viewBox="0 0 24 24" fill="#635BFF" xmlns="http://www.w3.org/2000/svg"><path d="M13.976 9.15c-2.172-.806-3.356-1.426-3.356-2.919 0-1.011.853-1.748 2.409-1.748 1.6 0 2.54.748 2.663 2.308h3.96c-.164-3.633-2.884-5.337-6.55-5.337-4.14 0-6.608 2.22-6.608 5.756 0 4.147 3.585 5.376 6.518 6.438 2.607.892 3.033 1.666 3.033 2.914 0 1.025-1.008 1.833-2.684 1.833-2.164 0-3.136-1.01-3.235-2.747h-4.06c.06 3.931 3.268 5.86 7.295 5.86 4.3 0 6.822-2.217 6.822-5.918 0-4.004-3.565-5.46-6.207-6.44z" /></svg>
        },
        {
            name: 'Twilio',
            icon: <svg className="w-6 h-6" viewBox="0 0 24 24" fill="#F22F46" xmlns="http://www.w3.org/2000/svg"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 21.6c-5.302 0-9.6-4.298-9.6-9.6s4.298-9.6 9.6-9.6 9.6 4.298 9.6 9.6-4.298 9.6-9.6 9.6zm2.4-14.4c-1.325 0-2.4 1.075-2.4 2.4s1.075 2.4 2.4 2.4 2.4-1.075 2.4-2.4-1.075-2.4-2.4-2.4zM9.6 14.4c-1.325 0-2.4 1.075-2.4 2.4s1.075 2.4 2.4 2.4 2.4-1.075 2.4-2.4-1.075-2.4-2.4-2.4z" /></svg>
        },
        {
            name: 'SendGrid',
            icon: <svg className="w-6 h-6" viewBox="0 0 24 24" fill="#1A82E2" xmlns="http://www.w3.org/2000/svg"><path d="M22.022 14.288c.636-.66.626-1.743-.022-2.39L12.564 2.56a1.69 1.69 0 0 0-2.392 0L2.001 10.73c-.649.648-.658 1.73-.021 2.39L9.4 20.536c.64.65 1.677.65 2.317 0l8.03-8.157h.001l2.274 2.308-5.753 5.842a1.688 1.688 0 0 1-2.391 0L4.305 10.765a3.376 3.376 0 0 1 .042-4.78l8.17-8.298a3.376 3.376 0 0 1 4.78 0l8.17 8.298a3.376 3.376 0 0 1 .042 4.78l-3.487 3.523z" /></svg>
        },
        {
            name: 'PostgreSQL',
            icon: <svg className="w-6 h-6" viewBox="0 0 24 24" fill="#336791" xmlns="http://www.w3.org/2000/svg"><path d="M12 0C5.372 0 0 5.373 0 12s5.372 12 12 12 12-5.373 12-12S18.628 0 12 0zm6.545 17.51a1.278 1.278 0 0 1-1.574 1.442l-.248-.052c-.524-.11-1.047-.23-1.57-.333-1.282-.252-2.584-.368-3.876-.08-1.597.355-3.045 1.15-4.45 2.062-.23.15-.55.192-.76.012-.224-.19-.188-.497-.046-.745 1.393-2.428 3.535-4.084 6.22-4.697 1.096-.25 2.193-.242 3.284.05.545.145 1.085.312 1.625.48.225.07.45.14.675.21.36.113.84-.093.72-1.348Z" /></svg>
        },
        {
            name: 'Google Sheets',
            icon: <svg className="w-6 h-6" viewBox="0 0 24 24" fill="#0F9D58" xmlns="http://www.w3.org/2000/svg"><path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z" /></svg>
        }
    ];

    return (
        <PageLayout title="Integrations" subtitle="Connect Fluxora to your favorite tools.">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                {integrations.map((tool, i) => (
                    <Card key={i} className="flex items-center gap-4 hover:bg-slate-50 transition-colors cursor-default p-4">
                        <div className="w-10 h-10 flex items-center justify-center bg-slate-100 rounded-lg shrink-0">
                            {tool.icon}
                        </div>
                        <span className="font-semibold text-slate-900">{tool.name}</span>
                    </Card>
                ))}
            </div>
        </PageLayout>
    );
};

export const Safety = () => (
    <PageLayout title="Security & Compliance" subtitle="Your data security is our top priority.">
        <div className="space-y-8">
            <Card>
                <div className="flex items-center gap-3 mb-4">
                    <Shield className="text-green-600" size={24} />
                    <h3 className="text-xl font-bold">SOC 2 Type II Compliant</h3>
                </div>
                <p className="text-slate-600">Fluxora is audited annually by independent third-party firms to ensure we meet the highest standards of security, availability, and confidentiality.</p>
            </Card>
            <Card>
                <div className="flex items-center gap-3 mb-4">
                    <Lock className="text-indigo-600" size={24} />
                    <h3 className="text-xl font-bold">End-to-End Encryption</h3>
                </div>
                <p className="text-slate-600">All data is encrypted in transit using TLS 1.3 and at rest using AES-256. Sensitive credentials are stored in a dedicated vault.</p>
            </Card>
        </div>
    </PageLayout>
);

export const ApiReference = () => (
    <PageLayout title="API Reference" subtitle="Programmatically manage your workflows.">
        <div className="prose prose-slate max-w-none">
            <h3>Authentication</h3>
            <p>All API requests must be authenticated using a Bearer Token. You can generate tokens in your dashboard settings.</p>
            <pre className="bg-slate-900 text-slate-50 p-4 rounded-lg overflow-x-auto">
                <code>Authorization: Bearer flx_live_...</code>
            </pre>

            <h3>Endpoints</h3>
            <div className="space-y-4 mt-4">
                <div className="flex items-center gap-4 border-b border-slate-100 pb-4">
                    <span className="bg-green-100 text-green-700 px-2 py-1 rounded text-sm font-mono font-bold">GET</span>
                    <code className="text-slate-700">/v1/workflows</code>
                    <span className="text-slate-500 text-sm ml-auto">List all workflows</span>
                </div>
                <div className="flex items-center gap-4 border-b border-slate-100 pb-4">
                    <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-sm font-mono font-bold">POST</span>
                    <code className="text-slate-700">/v1/workflows/:id/execute</code>
                    <span className="text-slate-500 text-sm ml-auto">Trigger a workflow</span>
                </div>
            </div>
        </div>
    </PageLayout>
);

export const Privacy = () => (
    <PageLayout title="Privacy Policy" subtitle="Last updated: January 1, 2026">
        <div className="prose prose-slate max-w-none text-slate-600">
            <p>At Fluxora, we take your privacy seriously. This Privacy Policy describes how we collect, use, and protect your personal information.</p>
            <h3>1. Information We Collect</h3>
            <p>We collect information you provide directly to us, such as when you create an account, subscribe to our newsletter, or request customer support.</p>
            <h3>2. How We Use Your Information</h3>
            <p>We use your information to provide, maintain, and improve our services, to process transactions, and to communicate with you.</p>
            <h3>3. Data Retention</h3>
            <p>We retain your personal information only for as long as is necessary to fulfill the purposes for which it was collected.</p>
            <h3>4. Contact Us</h3>
            <p>If you have any questions about this Privacy Policy, please contact us at privacy@fluxora.com.</p>
        </div>
    </PageLayout>
);

export const Terms = () => (
    <PageLayout title="Terms of Service" subtitle="Last updated: January 1, 2026">
        <div className="prose prose-slate max-w-none text-slate-600">
            <p>By accessing or using Fluxora, you agree to be bound by these Terms of Service.</p>
            <h3>1. Acceptance of Terms</h3>
            <p>Please read these terms carefully before using our services. If you do not agree to these terms, you may not use Fluxora.</p>
            <h3>2. Use of Services</h3>
            <p>You agree to use our services only for lawful purposes and in accordance with these Terms. You are responsible for all activity that occurs under your account.</p>
            <h3>3. Intellectual Property</h3>
            <p>The Fluxora platform and its original content, features, and functionality are owned by Fluxora Inc. and are protected by international copyright laws.</p>
            <h3>4. Termination</h3>
            <p>We may terminate or suspend your account immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach the Terms.</p>
        </div>
    </PageLayout>
);
