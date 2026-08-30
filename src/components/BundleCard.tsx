/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Calendar, Zap, HardDrive, Info } from 'lucide-react';
import { PlanData } from '../types/usage';

interface BundleCardProps {
  plan: PlanData;
  unit: 'MB' | 'GB';
}

export default function BundleCard({ plan, unit }: BundleCardProps) {
  const formatVolume = (mb: number) => {
    if (mb === -1) return 'Unlimited';
    if (unit === 'GB') return `${(mb / 1024).toFixed(2)} GB`;
    return `${mb.toFixed(0)} MB`;
  };

  const getProgressColor = (pct: number) => {
    if (pct < 25) return 'bg-rose-500';
    if (pct < 50) return 'bg-amber-500';
    return 'bg-emerald-500';
  };

  const getStatusColor = (status: string) => {
    return status === 'Active' ? 'text-emerald-600 bg-emerald-50' : 'text-slate-500 bg-slate-50';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm hover:shadow-md transition-shadow"
    >
      <div className="flex justify-between items-start mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-indigo-50 rounded-xl">
            <Zap className="w-5 h-5 text-indigo-600" />
          </div>
          <div>
            <h3 className="font-semibold text-slate-900 leading-tight">{plan.name}</h3>
            <span className={`inline-flex items-center px-2 py-0.5 mt-1.5 rounded-full text-[10px] font-bold tracking-wider uppercase ${getStatusColor(plan.status)}`}>
              {plan.status}
            </span>
          </div>
        </div>
        <div className="text-right">
          <p className="text-xs text-slate-400 font-medium uppercase tracking-tight">Speed</p>
          <p className="text-lg font-bold text-slate-800 tabular-nums">{plan.speed}</p>
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <div className="flex justify-between items-end mb-2">
            <span className="text-sm font-medium text-slate-500">Usage Progress</span>
            <span className="text-sm font-bold text-slate-900">{plan.totalVolume === -1 ? '∞' : `${plan.percentage.toFixed(1)}%`}</span>
          </div>
          <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${plan.percentage}%` }}
              transition={{ duration: 1, ease: "easeOut" }}
              className={`h-full ${getProgressColor(plan.percentage)}`}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 py-4 border-y border-slate-50">
          <div className="flex items-center gap-2">
            <HardDrive className="w-4 h-4 text-slate-400" />
            <div>
              <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Remaining</p>
              <p className="text-sm font-bold text-slate-800">{formatVolume(plan.remainingVolume)}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Info className="w-4 h-4 text-slate-400" />
            <div>
              <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Total</p>
              <p className="text-sm font-bold text-slate-800">{formatVolume(plan.totalVolume)}</p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4 pt-1">
          <div className="flex items-center gap-2 text-xs text-slate-500 bg-slate-50 px-3 py-2 rounded-lg flex-1">
            <Calendar className="w-3.5 h-3.5" />
            <span>Activated: <strong className="text-slate-700">{plan.activationDate.toLocaleDateString()}</strong></span>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-500 bg-slate-50 px-3 py-2 rounded-lg flex-1">
            <Calendar className="w-3.5 h-3.5" />
            <span>Expires: <strong className="text-slate-700">{plan.expiryDate.toLocaleDateString()}</strong></span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
