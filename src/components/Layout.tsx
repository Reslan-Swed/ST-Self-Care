/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ReactNode } from 'react';
import { Home, Zap, BarChart3, Receipt, LogOut, User } from 'lucide-react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

interface LayoutProps {
  children: ReactNode;
  activeTab?: string;
}

export default function Layout({ children, activeTab = 'Dashboard' }: LayoutProps) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  
  const navItems = [
    { name: 'Dashboard', icon: Home, path: '/' },
    { name: 'Active Bundles', icon: Zap, path: '/bundles' },
    { name: 'Usage Analytics', icon: BarChart3, path: '/usage' },
    { name: 'Bills & Payslips', icon: Receipt, path: '/bills' },
  ];

  return (
    <div className="flex h-screen w-full bg-[#F8FAFC] font-sans overflow-hidden text-[#1E293B]">
      {/* Sidebar */}
      <aside className="w-[240px] bg-white border-r border-[#E2E8F0] flex flex-col">
        <div className="p-8">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate('/')}>
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <div className="w-4 h-4 border-2 border-white rounded-sm"></div>
            </div>
            <span className="font-bold text-xl tracking-tight text-indigo-900">Portal.ST</span>
          </div>
        </div>

        <nav className="flex-1 px-4 py-2 space-y-1">
          {navItems.map((item) => {
            const isActive = item.name === activeTab;
            return (
              <button
                key={item.name}
                onClick={() => navigate(item.path)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${
                  isActive
                    ? 'bg-indigo-50 text-indigo-700'
                    : 'text-slate-500 hover:bg-slate-50'
                }`}
              >
                <item.icon className="w-5 h-5" />
                {item.name}
              </button>
            );
          })}
        </nav>

        <div className="p-6 border-t border-[#E2E8F0]">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-500">
              <User className="w-6 h-6" />
            </div>
            <div className="flex flex-col overflow-hidden">
              <span className="text-sm font-semibold text-slate-900 truncate" title={user?.fullUsername}>
                {user?.fullUsername || 'Guest User'}
              </span>
              <span className="text-xs text-emerald-600 font-medium">Active Session</span>
            </div>
          </div>
          <button 
            onClick={logout}
            className="w-full py-2 bg-slate-100 text-slate-600 hover:bg-slate-200 rounded-lg text-sm font-semibold transition-colors flex items-center justify-center gap-2"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="p-8"
        >
          {children}
        </motion.div>
      </main>
    </div>
  );
}
