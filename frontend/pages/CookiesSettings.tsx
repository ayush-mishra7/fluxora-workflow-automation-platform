import React, { useState, useEffect } from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Check } from 'lucide-react';

export const CookiesSettings: React.FC = () => {
    const [preferences, setPreferences] = useState({
        essential: true,
        analytics: false,
        marketing: false,
    });
    const [saved, setSaved] = useState(false);

    useEffect(() => {
        const stored = localStorage.getItem('cookie_preferences');
        if (stored) {
            setPreferences(JSON.parse(stored));
        }
    }, []);

    const handleSave = () => {
        localStorage.setItem('cookie_preferences', JSON.stringify(preferences));
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
    };

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col">
            <Navbar />
            <div className="flex-1 py-16 px-4">
                <div className="max-w-3xl mx-auto">
                    <h1 className="text-3xl font-bold text-slate-900 mb-6">Cookie Settings</h1>
                    <p className="text-slate-600 mb-8">
                        We use cookies to enhance your experience. You can manage your preferences below.
                        Essential cookies are always enabled to ensure the website works properly.
                    </p>

                    <Card className="mb-6">
                        <div className="flex items-center justify-between mb-2">
                            <div>
                                <h3 className="text-lg font-semibold text-slate-900">Essential Cookies</h3>
                                <p className="text-sm text-slate-500">Required for authentication and basic functionality.</p>
                            </div>
                            <div className="h-6 w-11 bg-primary-600 rounded-full relative opacity-50 cursor-not-allowed">
                                <div className="absolute right-1 top-1 h-4 w-4 bg-white rounded-full"></div>
                            </div>
                        </div>
                    </Card>

                    <Card className="mb-6">
                        <div className="flex items-center justify-between mb-2">
                            <div>
                                <h3 className="text-lg font-semibold text-slate-900">Analytics Cookies</h3>
                                <p className="text-sm text-slate-500">Help us understand how visitors interact with our website.</p>
                            </div>
                            <button
                                onClick={() => setPreferences(p => ({ ...p, analytics: !p.analytics }))}
                                className={`h-6 w-11 rounded-full relative transition-colors ${preferences.analytics ? 'bg-primary-600' : 'bg-slate-300'}`}
                            >
                                <div className={`absolute top-1 h-4 w-4 bg-white rounded-full transition-all ${preferences.analytics ? 'right-1' : 'left-1'}`}></div>
                            </button>
                        </div>
                    </Card>

                    <Card className="mb-8">
                        <div className="flex items-center justify-between mb-2">
                            <div>
                                <h3 className="text-lg font-semibold text-slate-900">Marketing Cookies</h3>
                                <p className="text-sm text-slate-500">Used to deliver relevant advertisements and track performance.</p>
                            </div>
                            <button
                                onClick={() => setPreferences(p => ({ ...p, marketing: !p.marketing }))}
                                className={`h-6 w-11 rounded-full relative transition-colors ${preferences.marketing ? 'bg-primary-600' : 'bg-slate-300'}`}
                            >
                                <div className={`absolute top-1 h-4 w-4 bg-white rounded-full transition-all ${preferences.marketing ? 'right-1' : 'left-1'}`}></div>
                            </button>
                        </div>
                    </Card>

                    <div className="flex justify-end">
                        <Button size="lg" onClick={handleSave} className="w-full sm:w-auto">
                            {saved ? <><Check className="mr-2 h-4 w-4" /> Preferences Saved</> : 'Save Preferences'}
                        </Button>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
};
