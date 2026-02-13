import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Workflow, 
  Activity, 
  Settings, 
  LogOut, 
  Zap, 
  CreditCard,
  User as UserIcon,
  PlusCircle,
  X
} from 'lucide-react';
import { MOCK_USER } from '../constants';

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate('/');
  };

  const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
    { icon: Workflow, label: 'Workflows', path: '/workflows' },
    { icon: PlusCircle, label: 'Builder', path: '/builder' },
    { icon: Activity, label: 'Executions', path: '/logs' },
    { icon: CreditCard, label: 'Billing', path: '/pricing' }, // Reusing pricing page for billing view
    { icon: UserIcon, label: 'Account', path: '/profile' },
  ];

  const mobileClasses = isOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full';

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/50 z-40 lg:hidden backdrop-blur-sm transition-opacity"
          onClick={onClose}
        />
      )}

      <aside className={`
        fixed lg:static inset-y-0 left-0 z-50
        flex flex-col w-72 h-screen bg-white border-r border-slate-100 
        transition-transform duration-300 ease-in-out lg:translate-x-0
        ${mobileClasses}
      `}>
        {/* Logo Area */}
        <div className="h-20 flex items-center justify-between px-8 border-b border-slate-50 shrink-0">
          <div className="flex items-center gap-2">
             <div className="p-1.5 bg-primary-600 rounded-lg text-white">
                <Zap size={20} fill="currentColor" />
              </div>
            <span className="text-xl font-bold text-slate-900">Fluxora</span>
          </div>
          <button onClick={onClose} className="lg:hidden text-slate-400 hover:text-slate-600">
            <X size={24} />
          </button>
        </div>

        {/* Navigation */}
        <div className="flex-1 overflow-y-auto py-6 px-4 space-y-1 no-scrollbar">
          <div className="mb-6 px-4">
              <button 
                onClick={() => { navigate('/builder'); onClose?.(); }} 
                className="w-full bg-slate-900 hover:bg-slate-800 text-white rounded-xl py-3 px-4 flex items-center justify-center gap-2 font-medium transition-all shadow-lg shadow-slate-900/20 group"
              >
                  <PlusCircle size={18} className="group-hover:scale-110 transition-transform"/>
                  <span>New Workflow</span>
              </button>
          </div>

          <p className="px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Platform</p>
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
                  isActive
                    ? 'bg-primary-50 text-primary-700 font-semibold'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`
              }
            >
              <item.icon size={20} strokeWidth={2} className="group-hover:scale-105 transition-transform" />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </div>

        {/* User Footer */}
        <div className="p-4 border-t border-slate-100 shrink-0">
          <div className="bg-slate-50 rounded-2xl p-4 flex items-center justify-between group cursor-pointer hover:bg-slate-100 transition-colors">
              <div className="flex items-center gap-3">
                  <img src={MOCK_USER.avatar} alt="User" className="w-10 h-10 rounded-full border border-white shadow-sm" />
                  <div className="overflow-hidden">
                      <p className="text-sm font-semibold text-slate-900 truncate">{MOCK_USER.name}</p>
                      <p className="text-xs text-slate-500 truncate">{MOCK_USER.email}</p>
                  </div>
              </div>
              <button onClick={handleLogout} className="text-slate-400 hover:text-red-500 transition-colors p-1">
                  <LogOut size={18} />
              </button>
          </div>
        </div>
      </aside>
    </>
  );
};