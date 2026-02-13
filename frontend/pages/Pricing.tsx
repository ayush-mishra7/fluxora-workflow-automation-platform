import React from 'react';
import { Check } from 'lucide-react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Navbar } from '../components/Navbar';
import { useLocation } from 'react-router-dom';

export const Pricing: React.FC = () => {
  const location = useLocation();
  const isDashboard = location.pathname.includes('dashboard') || location.pathname.includes('billing');

  const plans = [
    {
      name: 'Starter',
      price: '$0',
      period: '/month',
      desc: 'Perfect for side projects and learning.',
      features: ['500 Executions / mo', '3 Active Workflows', 'Community Support', '1 day log retention'],
      cta: 'Start for Free',
      variant: 'outline' as const
    },
    {
      name: 'Pro',
      price: '$49',
      period: '/month',
      desc: 'For growing teams and businesses.',
      features: ['50,000 Executions / mo', 'Unlimited Workflows', 'Priority Email Support', '30 day log retention', 'Webhook Triggers'],
      cta: 'Get Started',
      popular: true,
      variant: 'primary' as const
    },
    {
      name: 'Business',
      price: '$199',
      period: '/month',
      desc: 'Advanced security and performance.',
      features: ['1M Executions / mo', 'SSO & SAML', 'Dedicated Success Manager', '1 year log retention', 'On-premise execution agents'],
      cta: 'Contact Sales',
      variant: 'outline' as const
    }
  ];

  return (
    <div className={`${!isDashboard ? 'bg-white' : 'p-6 lg:p-10 max-w-[1600px] mx-auto'}`}>
      {!isDashboard && <Navbar />}
      
      <div className={`${!isDashboard ? 'py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8' : ''}`}>
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">Simple, transparent pricing</h1>
          <p className="text-xl text-slate-600">Choose the plan that's right for your automation needs.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, i) => (
            <Card key={i} className={`relative flex flex-col ${plan.popular ? 'border-primary-500 ring-2 ring-primary-500 ring-opacity-50' : ''}`}>
              {plan.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                  Most Popular
                </div>
              )}
              <div className="mb-6">
                <h3 className="text-xl font-bold text-slate-900">{plan.name}</h3>
                <p className="text-slate-500 mt-2 text-sm h-10">{plan.desc}</p>
              </div>
              <div className="mb-6">
                <span className="text-4xl font-extrabold text-slate-900">{plan.price}</span>
                <span className="text-slate-500">{plan.period}</span>
              </div>
              <ul className="space-y-4 mb-8 flex-1">
                {plan.features.map((feat, j) => (
                  <li key={j} className="flex items-start gap-3">
                    <Check size={20} className="text-emerald-500 shrink-0" />
                    <span className="text-slate-600 text-sm">{feat}</span>
                  </li>
                ))}
              </ul>
              <Button variant={plan.variant} className="w-full">
                {plan.cta}
              </Button>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};