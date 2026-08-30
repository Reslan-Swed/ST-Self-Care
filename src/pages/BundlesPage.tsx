/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { 
  Activity, 
  RefreshCw,
  HardDrive
} from 'lucide-react';
import Layout from '../components/Layout';
import { useAuth } from '../hooks/useAuth';
import { usageService } from '../services/usage.service';
import { PlanData } from '../types/usage';
import BundleCard from '../components/BundleCard';

export default function BundlesPage() {
  const { user } = useAuth();
  const [bundles, setBundles] = useState<PlanData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [unit, setUnit] = useState<'MB' | 'GB'>('GB');

  const fetchBundles = async () => {
    if (!user) return;
    setIsLoading(true);
    try {
      const data = await usageService.getActiveBundles(user.fullUsername, user.password || '');
      setBundles(data);
    } catch (error) {
      console.error('Failed to fetch bundles:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchBundles();
  }, [user]);

  if (!user) return null;

  return (
    <Layout activeTab="Active Bundles">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Active Bundles</h1>
        <p className="text-slate-500 text-sm">Manage and track your active internet plans and volume usage.</p>
      </header>

      <section className="mb-12">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <Activity className="w-6 h-6 text-indigo-600" />
            <h2 className="text-xl font-bold text-slate-900">Usage Overview</h2>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex bg-slate-200/50 p-1 rounded-xl border border-slate-200">
              <button
                onClick={() => setUnit('MB')}
                className={`px-4 py-1.5 text-xs font-bold rounded-lg transition-all ${unit === 'MB' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500'}`}
              >
                MB
              </button>
              <button
                onClick={() => setUnit('GB')}
                className={`px-4 py-1.5 text-xs font-bold rounded-lg transition-all ${unit === 'GB' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500'}`}
              >
                GB
              </button>
            </div>
            <button 
              onClick={fetchBundles}
              disabled={isLoading}
              className="p-2.5 bg-white border border-slate-200 text-slate-500 hover:text-indigo-600 hover:border-indigo-100 rounded-xl transition-all shadow-sm active:scale-95"
              title="Refresh Bundles"
            >
              <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
            </button>
          </div>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map(i => (
              <div key={i} className="bg-white rounded-2xl p-6 h-64 border border-slate-100 animate-pulse" />
            ))}
          </div>
        ) : bundles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {bundles.map(plan => (
              <BundleCard key={plan.id} plan={plan} unit={unit} />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl p-12 border border-slate-100 text-center shadow-sm">
            <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <HardDrive className="w-8 h-8 text-slate-300" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">No Active Bundles</h3>
            <p className="text-slate-500 max-w-xs mx-auto mt-2">You don't have any active internet bundles at the moment.</p>
          </div>
        )}
      </section>
    </Layout>
  );
}
