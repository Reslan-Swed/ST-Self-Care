/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { 
  AlertCircle, 
  ShieldCheck, 
  Globe, 
  Phone, 
  CreditCard,
  BadgeInfo,
} from 'lucide-react';
import Layout from '../components/Layout';
import { useAuth } from '../hooks/useAuth';

export default function DashboardPage() {
  const { user } = useAuth();

  const formatDate = (dateStr?: string) => {
    if (!dateStr) return '---';
    const y = dateStr.substring(0, 4);
    const m = dateStr.substring(4, 6);
    const d = dateStr.substring(6, 8);
    return `${y}-${m}-${d}`;
  };

  if (!user) return null;

  return (
    <Layout activeTab="Dashboard">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div className="flex flex-col">
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Account Dashboard</h1>
          <p className="text-slate-500 text-sm">Welcome back, {user.SubscriberID}. Here is your current internet status.</p>
        </div>
        <div className="bg-white px-4 py-2 rounded-xl border border-slate-200 shadow-sm flex items-center gap-3">
          <Globe className="w-4 h-4 text-slate-400" />
          <span className="text-xs font-medium text-slate-400 uppercase tracking-widest">Static IP</span>
          <span className="font-mono text-slate-700 font-medium">{user.IPAddress || '---.---.---.---'}</span>
        </div>
      </header>

      {user.isFinanciallyDisconnected && (
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-8 p-6 bg-red-50 border border-red-100 rounded-2xl flex items-center gap-4 text-red-700 shadow-sm"
        >
          <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center shrink-0">
            <AlertCircle className="w-6 h-6 text-red-600" />
          </div>
          <div>
            <h3 className="font-bold text-lg">Financial Disconnection</h3>
            <p className="text-sm opacity-90">Your account is currently disconnected due to unpaid bills. Please settle your outstanding balance.</p>
          </div>
        </motion.div>
      )}

      {/* Account Info Cards */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm group hover:border-indigo-100 transition-all">
          <div className="flex justify-between items-start mb-4">
            <span className="text-slate-500 text-sm font-medium">Subscription Speed</span>
            <ShieldCheck className="w-5 h-5 text-emerald-500" />
          </div>
          <div className="text-2xl font-bold text-slate-900">{user.mappedSpeed}</div>
          <div className="mt-2 flex items-center gap-2 text-sm text-slate-400">
             <span className="bg-emerald-100 text-emerald-700 text-[10px] uppercase font-bold px-2 py-0.5 rounded">
               {user.mappedStatus}
             </span>
             <span>Status</span>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm group hover:border-indigo-100 transition-all">
          <div className="flex justify-between items-start mb-4">
            <span className="text-slate-500 text-sm font-medium">Charging Model</span>
            <CreditCard className="w-5 h-5 text-amber-500" />
          </div>
          <div className="text-2xl font-bold text-slate-900">{user.mappedChargingType}</div>
          <div className="mt-2 text-sm text-slate-400">Profile ID: {user.UserProfileID}</div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm group hover:border-indigo-100 transition-all">
          <div className="flex justify-between items-start mb-4">
            <span className="text-slate-500 text-sm font-medium">Status</span>
            <BadgeInfo className="w-5 h-5 text-amber-500" />
          </div>
          <div className="text-2xl font-bold text-slate-900">{user.mappedStatus}</div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm group hover:border-indigo-100 transition-all">
          <div className="flex justify-between items-start mb-4">
            <span className="text-slate-500 text-sm font-medium">Contact Number</span>
            <Phone className="w-5 h-5 text-indigo-500" />
          </div>
          <div className="text-2xl font-bold text-slate-900">{user.ContactTeleNo || '---'}</div>
          <div className="mt-2 text-sm text-slate-400">Verified Phone</div>
        </div>
      </section>

      {/* Account Timing */}
      <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm max-w-2xl">
        <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
          <Clock className="w-5 h-5 text-indigo-600" />
          Account Timeline
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Effective Date</p>
            <p className="text-sm font-bold text-slate-700">{formatDate(user.EffectTime)}</p>
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Expiry Date</p>
            <p className="text-sm font-bold text-indigo-600">{formatDate(user.ExpireTime)}</p>
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Last Usage</p>
            <p className="text-sm font-bold text-slate-500">{formatDate(user.LastUseEndTime)}</p>
          </div>
        </div>
      </div>
    </Layout>
  );
}

function Clock(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );
}
