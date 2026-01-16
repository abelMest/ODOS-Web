
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
// Added 'Users' to imports from lucide-react
import { Shield, Activity, Box, Database, Terminal, Cpu, Zap, Wifi, Users } from 'lucide-react';

export const TelemetryDashboard: React.FC = () => {
  const [data, setData] = useState<number[]>(Array(20).fill(20));
  
  useEffect(() => {
    const interval = setInterval(() => {
      setData(prev => [...prev.slice(1), Math.floor(Math.random() * 60) + 20]);
    }, 500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="glass-panel p-6 rounded-xl border border-tactical-border relative overflow-hidden group">
      <div className="flex justify-between items-start mb-6">
        <div>
          <div className="flex items-center gap-2 text-tactical-accent mb-1">
            <Activity size={16} className="animate-pulse" />
            <span className="text-[10px] font-mono font-bold tracking-[0.2em] uppercase">System Telemetry</span>
          </div>
          <h3 className="text-xl font-bold font-sans tracking-tight">Active Operations Feed</h3>
        </div>
        <div className="text-right font-mono">
          <div className="text-xs text-tactical-success flex items-center gap-1">
             <div className="w-1.5 h-1.5 rounded-full bg-tactical-success animate-ping" />
             STATUS: NOMINAL
          </div>
          <div className="text-[10px] text-slate-500 mt-1">LATENCY: 14ms</div>
        </div>
      </div>

      <div className="h-32 flex items-end gap-1 px-2 border-b border-tactical-border/50 pb-2">
        {data.map((val, i) => (
          <motion.div
            key={i}
            initial={false}
            animate={{ height: `${val}%` }}
            className={`flex-1 rounded-t-sm transition-colors duration-500 ${val > 60 ? 'bg-tactical-warning' : 'bg-tactical-accent/40'}`}
          />
        ))}
      </div>

      <div className="grid grid-cols-2 gap-4 mt-6">
        <div className="flex items-center gap-3 p-3 bg-tactical-bg/50 rounded-lg border border-tactical-border">
          <Database size={16} className="text-tactical-accent" />
          <div>
            <div className="text-[9px] text-slate-500 uppercase font-bold tracking-widest">Cache Utility</div>
            <div className="text-sm font-mono font-bold">88.4%</div>
          </div>
        </div>
        <div className="flex items-center gap-3 p-3 bg-tactical-bg/50 rounded-lg border border-tactical-border">
          <Zap size={16} className="text-tactical-warning" />
          <div>
            <div className="text-[9px] text-slate-500 uppercase font-bold tracking-widest">Power Grid</div>
            <div className="text-sm font-mono font-bold">4.2kW</div>
          </div>
        </div>
      </div>
      
      <div className="absolute top-0 right-0 p-2 opacity-5 pointer-events-none">
        <Terminal size={120} />
      </div>
    </div>
  );
};

export const EcosystemBento: React.FC = () => {
  const systems = [
    { id: 'WABI', icon: <Shield />, label: 'Intelligence', status: 'Scanning', color: 'text-tactical-error', border: 'border-tactical-error/30' },
    { id: 'SABI', icon: <Wifi />, label: 'Logistics', status: 'Synchronized', color: 'text-tactical-accent', border: 'border-tactical-accent/30' },
    { id: 'ODOS', icon: <Cpu />, label: 'Operations', status: 'Optimizing', color: 'text-tactical-success', border: 'border-tactical-success/30' },
    { id: 'MINA', icon: <Users />, label: 'Outreach', status: 'Connected', color: 'text-tactical-warning', border: 'border-tactical-warning/30' },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-8">
      {systems.map((s) => (
        <motion.div
          key={s.id}
          whileHover={{ scale: 1.02, backgroundColor: 'rgba(30, 41, 59, 0.4)' }}
          className={`glass-panel p-5 rounded-2xl border ${s.border} flex flex-col gap-4 cursor-pointer`}
        >
          <div className="flex justify-between items-center">
            <div className={`p-2 rounded-lg bg-slate-800 ${s.color}`}>
              {s.icon}
            </div>
            <div className="text-[10px] font-mono text-slate-500 uppercase tracking-tighter">NODE_{s.id}</div>
          </div>
          <div>
            <div className="text-lg font-black tracking-tight">{s.id}</div>
            <div className="text-[10px] uppercase font-bold text-slate-400 tracking-widest">{s.label}</div>
          </div>
          <div className="mt-auto pt-4 flex items-center gap-2 border-t border-tactical-border/30">
            <div className={`w-1.5 h-1.5 rounded-full ${s.color.replace('text', 'bg')} animate-pulse`} />
            <span className="text-[9px] font-mono uppercase text-slate-400">{s.status}</span>
          </div>
        </motion.div>
      ))}
    </div>
  );
};