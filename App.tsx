/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HeroScene, NodeVisualizer } from './components/HealthViz';
import { TelemetryDashboard, EcosystemBento } from './components/DigitalHealthDiagrams';
import { 
  ArrowRight, 
  Menu, 
  X, 
  Terminal, 
  Database, 
  Globe, 
  Target, 
  AlertCircle, 
  ChevronRight,
  Fingerprint,
  Link,
  Layers
} from 'lucide-react';

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeTab, setActiveTab] = useState('surveillance');

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const systemTime = new Date().toLocaleTimeString('en-US', { hour12: false });

  return (
    <div className="min-h-screen bg-tactical-bg text-slate-200 font-sans selection:bg-tactical-accent selection:text-tactical-bg">
      <div className="scanline pointer-events-none" />

      {/* Tactical HUD Header */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'glass-panel py-3 px-6 mx-4 mt-4 rounded-full border-tactical-accent/20' : 'py-8 px-10'}`}>
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center gap-4">
            <div className="flex flex-col">
              <span className="text-2xl font-black tracking-tighter text-white flex items-center gap-2">
                <Target className="text-tactical-accent" size={24} />
                ODOS<span className="text-tactical-accent font-light">SET</span>
              </span>
              <span className="text-[8px] font-mono text-tactical-accent tracking-[0.4em] uppercase opacity-60">Operations Unit 01</span>
            </div>
          </div>
          
          <div className="hidden lg:flex items-center gap-8 font-mono text-[10px] tracking-widest text-slate-400">
            <a href="#ecosystem" className="hover:text-tactical-accent transition-colors flex items-center gap-1">
              <Layers size={12} /> ECOSYSTEM
            </a>
            <a href="#mission" className="hover:text-tactical-accent transition-colors flex items-center gap-1">
              <Target size={12} /> MISSION
            </a>
            <div className="h-4 w-[1px] bg-slate-800" />
            <div className="flex items-center gap-2 text-tactical-accent">
               <span className="animate-pulse">●</span> SYS_TIME: {systemTime}
            </div>
          </div>

          <button className="px-6 py-2 bg-tactical-accent/10 border border-tactical-accent/30 text-tactical-accent rounded-full text-[10px] font-bold tracking-widest uppercase hover:bg-tactical-accent hover:text-tactical-bg transition-all">
            Secure Access
          </button>
        </div>
      </nav>

      <main>
        {/* Command Center Hero */}
        <header className="relative min-h-screen flex items-center justify-center overflow-hidden border-b border-tactical-border/30">
          <HeroScene />
          
          <div className="relative z-20 container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 pt-24">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 glass-panel border-tactical-accent/20 rounded-full text-tactical-accent text-[10px] font-mono mb-8">
                <AlertCircle size={14} /> SYSTEM: UNIFIED HEALTH ECOSYSTEM ACTIVE
              </div>
              <h1 className="text-5xl lg:text-8xl font-black text-white leading-[0.9] tracking-tighter mb-8">
                TACTICAL <br/>
                <span className="text-tactical-accent glow-text-cyan">LOGISTICS</span> <br/>
                ENGINE
              </h1>
              <p className="text-lg text-slate-400 max-w-lg mb-12 font-medium leading-relaxed">
                Autonomous coordination of outbreak surveillance, pharmaceutical supply chains, and community intelligence in a single command interface.
              </p>
              
              <div className="flex items-center gap-6">
                <button className="px-10 py-5 bg-tactical-accent text-tactical-bg font-black uppercase tracking-widest text-xs rounded-lg hover:shadow-[0_0_30px_rgba(6,182,212,0.4)] transition-all">
                  Initialize Protocol
                </button>
                <div className="flex flex-col font-mono text-[9px] text-slate-500 uppercase tracking-widest">
                  <span>Authorized use only</span>
                  <span>Encryption: AES-256-GCM</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="hidden lg:block"
            >
              <TelemetryDashboard />
            </motion.div>
          </div>

          <div className="absolute bottom-10 left-10 hidden xl:flex flex-col gap-4 font-mono text-[9px] text-slate-600">
             <div className="flex gap-2"><span className="text-tactical-accent">01</span> DATA_STREAMS: ENCRYPTED</div>
             <div className="flex gap-2"><span className="text-tactical-accent">02</span> UPLINK_STATUS: STABLE</div>
             <div className="flex gap-2"><span className="text-tactical-accent">03</span> NODE_COUNT: 4,092</div>
          </div>
        </header>

        {/* Bento Ecosystem */}
        <section id="ecosystem" className="py-32 relative">
          <div className="container mx-auto px-6">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-8">
              <div>
                <h2 className="text-3xl lg:text-5xl font-black text-white mb-4">Unified Nodes</h2>
                <p className="text-slate-500 font-mono text-xs uppercase tracking-widest">Cross-Platform Integration Layer</p>
              </div>
              <div className="flex gap-2 p-1 bg-tactical-surface rounded-lg border border-tactical-border">
                {['surveillance', 'delivery'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-4 py-2 rounded-md text-[10px] font-bold uppercase tracking-widest transition-all ${activeTab === tab ? 'bg-tactical-accent text-tactical-bg' : 'text-slate-500 hover:text-white'}`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            <EcosystemBento />

            <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
               <div className="lg:col-span-2 glass-panel p-10 rounded-3xl border-tactical-border relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-8 text-tactical-accent/10"><Globe size={160}/></div>
                  <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                    <Fingerprint className="text-tactical-accent" /> Biometric Custody Transfer
                  </h3>
                  <p className="text-slate-400 leading-relaxed mb-8 max-w-xl">
                    Our ODOS logistics engine ensures that life-critical supplies move safely from global hubs to local clinics with cryptographically verifiable proof of delivery at every handoff.
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <div className="px-4 py-2 bg-tactical-bg rounded border border-tactical-border text-[9px] font-mono text-slate-500 uppercase tracking-widest">Route_Optim_v4</div>
                    <div className="px-4 py-2 bg-tactical-bg rounded border border-tactical-border text-[9px] font-mono text-slate-500 uppercase tracking-widest">Cold_Chain_Secure</div>
                    <div className="px-4 py-2 bg-tactical-bg rounded border border-tactical-border text-[9px] font-mono text-slate-500 uppercase tracking-widest">RealTime_Tracking</div>
                  </div>
               </div>
               <div className="glass-panel p-10 rounded-3xl border-tactical-accent/30 bg-tactical-accent/5 flex flex-col justify-between">
                  <div>
                    <div className="text-[10px] font-mono text-tactical-accent uppercase tracking-widest mb-4">Operational Insight</div>
                    <h3 className="text-xl font-bold mb-4 italic">"Efficiency is the ultimate form of protection."</h3>
                  </div>
                  <div className="flex items-center gap-4 mt-8 pt-8 border-t border-tactical-accent/20">
                    <div className="w-10 h-10 rounded-full bg-slate-700 overflow-hidden grayscale">
                      <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&auto=format&fit=crop" alt="user" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-white">SYSTEM_CMD</div>
                      <div className="text-[9px] text-slate-500 uppercase">Director of Logistics</div>
                    </div>
                  </div>
               </div>
            </div>
          </div>
        </section>

        {/* Mission Telemetry */}
        <section id="mission" className="py-32 bg-tactical-surface relative overflow-hidden">
           <div className="absolute inset-0 opacity-10"><HeroScene /></div>
           <div className="container mx-auto px-6 relative z-10">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
                 <div className="relative aspect-video glass-panel rounded-3xl overflow-hidden">
                    <NodeVisualizer />
                    <div className="absolute bottom-6 left-6 p-4 glass-panel rounded-xl text-[10px] font-mono flex flex-col gap-1">
                      <div className="text-tactical-accent">LAT: 0.0234</div>
                      <div className="text-tactical-accent">LONG: 32.5832</div>
                      <div className="text-slate-400 mt-2 uppercase tracking-widest">Sub-Saharan Node_Active</div>
                    </div>
                 </div>

                 <div>
                    <h4 className="text-tactical-accent text-[10px] font-mono tracking-[0.4em] uppercase mb-6">Ubuntu Protocol</h4>
                    <h2 className="text-4xl lg:text-6xl font-black text-white mb-8 tracking-tighter">INTELLIGENT HEALTH INFRASTRUCTURE</h2>
                    <p className="text-lg text-slate-400 mb-10 leading-relaxed">
                      WABI monitors. SABI tracks. ODOS delivers. MINA informs. We turn fragmented healthcare systems into one connected, resilient, and responsive public health network.
                    </p>
                    
                    <ul className="space-y-6">
                      {[
                        { title: 'Predictive Outbreak Response', icon: <Terminal size={18} /> },
                        { title: 'Global Supply Chain Verification', icon: <Link size={18} /> },
                        { title: 'Last-Mile Digital Handshake', icon: <Fingerprint size={18} /> }
                      ].map((item, i) => (
                        <li key={i} className="flex items-center gap-4 group cursor-pointer">
                           <div className="w-10 h-10 rounded-lg bg-tactical-bg border border-tactical-border flex items-center justify-center text-tactical-accent group-hover:scale-110 group-hover:bg-tactical-accent group-hover:text-tactical-bg transition-all">
                              {item.icon}
                           </div>
                           <span className="font-bold text-sm text-slate-300 group-hover:text-white transition-colors">{item.title}</span>
                           <ChevronRight size={14} className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
                        </li>
                      ))}
                    </ul>
                 </div>
              </div>
           </div>
        </section>

        {/* Tactical Footer / Terminal */}
        <footer className="py-24 border-t border-tactical-border/50 bg-tactical-bg relative">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-16 mb-20">
              <div className="lg:col-span-2">
                <div className="text-3xl font-black text-white tracking-tighter mb-8 flex items-center gap-3">
                  <Target className="text-tactical-accent" /> ODOS<span className="text-tactical-accent font-light italic">SET</span>
                </div>
                <div className="max-w-md font-mono text-[10px] text-slate-500 leading-relaxed uppercase tracking-widest">
                  Optimal Delivery & Operations System. Built for mission-critical public health infrastructure. 
                  Encrypted communication via decentralized ledger technology.
                </div>
                <div className="mt-12 flex gap-6">
                  <a href="#" className="p-2 glass-panel hover:text-tactical-accent transition-all"><Terminal size={18}/></a>
                  <a href="#" className="p-2 glass-panel hover:text-tactical-accent transition-all"><Globe size={18}/></a>
                  <a href="#" className="p-2 glass-panel hover:text-tactical-accent transition-all"><Database size={18}/></a>
                </div>
              </div>

              <div>
                <h5 className="text-[10px] font-mono text-tactical-accent uppercase tracking-[0.4em] mb-8">Navigation</h5>
                <ul className="space-y-4 text-xs font-bold uppercase tracking-widest text-slate-400">
                  <li><a href="#" className="hover:text-white transition-colors">Surveillance_Hub</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Logistics_Engine</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Command_Matrix</a></li>
                </ul>
              </div>

              <div>
                <h5 className="text-[10px] font-mono text-tactical-accent uppercase tracking-[0.4em] mb-8">Access</h5>
                <ul className="space-y-4 text-xs font-bold uppercase tracking-widest text-slate-400">
                  <li><a href="#" className="hover:text-white transition-colors">For Governments</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">For Health Orgs</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Operator Log</a></li>
                </ul>
              </div>
            </div>

            <div className="pt-12 border-t border-tactical-border/20 flex flex-col md:flex-row justify-between items-center gap-8 text-[8px] font-mono text-slate-600 uppercase tracking-[0.5em]">
               <div>© 2026 ODOS_PROTOCOL. ALL SYSTEMS GO.</div>
               <div className="flex gap-12">
                  <span className="hover:text-tactical-accent transition-colors cursor-pointer">Security_Cert</span>
                  <span className="hover:text-tactical-accent transition-colors cursor-pointer">Privacy_Auth</span>
                  <span className="hover:text-tactical-accent transition-colors cursor-pointer">Root_Access</span>
               </div>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default App;
