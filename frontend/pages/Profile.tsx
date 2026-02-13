import React from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { MOCK_USER } from '../constants';
import { User, Mail, Shield, CreditCard } from 'lucide-react';

export const Profile: React.FC = () => {
  return (
    <div className="p-6 lg:p-10 max-w-4xl mx-auto space-y-8">
      <h1 className="text-3xl font-bold text-slate-900">Account Settings</h1>

      {/* Profile Header */}
      <Card className="flex flex-col md:flex-row items-center gap-6">
        <img src={MOCK_USER.avatar} alt="Avatar" className="w-24 h-24 rounded-full border-4 border-slate-50" />
        <div className="text-center md:text-left flex-1">
            <h2 className="text-2xl font-bold text-slate-900">{MOCK_USER.name}</h2>
            <p className="text-slate-500">{MOCK_USER.email}</p>
            <div className="flex items-center justify-center md:justify-start gap-2 mt-3">
                <span className="px-3 py-1 bg-primary-50 text-primary-700 rounded-full text-xs font-bold uppercase tracking-wider">
                    {MOCK_USER.plan} Plan
                </span>
                <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-medium">
                    ID: {MOCK_USER.id}
                </span>
            </div>
        </div>
        <Button variant="outline">Edit Profile</Button>
      </Card>

      {/* Plan Usage */}
      <Card>
        <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
            <CreditCard size={20} className="text-slate-400" />
            Plan Usage
        </h3>
        <div className="space-y-6">
            <div>
                <div className="flex justify-between text-sm mb-2">
                    <span className="font-medium text-slate-700">Monthly Credits</span>
                    <span className="text-slate-500">{MOCK_USER.creditsUsed.toLocaleString()} / {MOCK_USER.creditsLimit.toLocaleString()}</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
                    <div className="bg-primary-600 h-3 rounded-full" style={{ width: `${(MOCK_USER.creditsUsed / MOCK_USER.creditsLimit) * 100}%` }}></div>
                </div>
                <p className="text-xs text-slate-500 mt-2">Credits reset on June 1, 2026</p>
            </div>
        </div>
        <div className="mt-6 pt-6 border-t border-slate-100 flex justify-end">
             <Button>Upgrade Plan</Button>
        </div>
      </Card>

      {/* General Settings Form (Visual Only) */}
      <Card>
        <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
            <Shield size={20} className="text-slate-400" />
            Security
        </h3>
        <div className="space-y-4">
            <div className="flex items-center justify-between py-2">
                <div>
                    <p className="font-medium text-slate-900">Two-Factor Authentication</p>
                    <p className="text-sm text-slate-500">Add an extra layer of security to your account.</p>
                </div>
                <div className="relative inline-block w-12 h-6 transition duration-200 ease-in-out">
                    <input type="checkbox" className="absolute w-6 h-6 rounded-full bg-white border-2 border-slate-300 appearance-none cursor-pointer checked:right-0 checked:bg-primary-600 checked:border-primary-600 right-6 transition-all" />
                    <label className="block overflow-hidden h-6 rounded-full bg-slate-200 cursor-pointer"></label>
                </div>
            </div>
             <div className="flex items-center justify-between py-2 border-t border-slate-100">
                <div>
                    <p className="font-medium text-slate-900">Password</p>
                    <p className="text-sm text-slate-500">Last changed 3 months ago.</p>
                </div>
                <Button variant="secondary" size="sm">Change Password</Button>
            </div>
        </div>
      </Card>
    </div>
  );
};