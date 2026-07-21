import { useState } from 'react';
import { Calculator, TrendingUp, DollarSign, Clock, Zap, ArrowRight } from 'lucide-react';

export default function DecisionRoiCalculator() {
  const [revenueMillions, setRevenueMillions] = useState(50); // $50M default
  const [dataWastePercent, setDataWastePercent] = useState(12); // 12% default inefficiency
  const [efficiencyGain, setEfficiencyGain] = useState(35); // 35% target optimization

  // Calculations
  const totalWaste = (revenueMillions * 1000000) * (dataWastePercent / 100);
  const projectedSavings = totalWaste * (efficiencyGain / 100);
  const estimatedHoursSaved = Math.round((revenueMillions * 120) * (efficiencyGain / 100));
  const roiMultiplier = ((projectedSavings / 150000) * 100).toFixed(0);

  return (
    <div className="glass-card p-6 sm:p-8 rounded-2xl border border-white/10 space-y-6 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute -top-24 -right-24 w-72 h-72 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20">
            <Calculator className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-semibold text-white text-base">Interactive Decision ROI Calculator</h3>
            <p className="text-xs text-zinc-400 font-mono">Estimate enterprise savings from Data Strategy & AI Optimization</p>
          </div>
        </div>
        <span className="hidden sm:inline-block px-2.5 py-1 rounded-full text-[10px] font-mono bg-blue-500/10 text-blue-300 border border-blue-500/20">
          Executive Simulator
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Sliders Column */}
        <div className="md:col-span-2 space-y-5">
          {/* Slider 1: Annual Revenue */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-zinc-300">Annual Enterprise Revenue</span>
              <span className="text-blue-400 font-semibold">${revenueMillions}M USD</span>
            </div>
            <input
              type="range"
              min="5"
              max="500"
              step="5"
              value={revenueMillions}
              onChange={(e) => setRevenueMillions(Number(e.target.value))}
              className="w-full accent-blue-500 bg-white/10 h-2 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-[10px] font-mono text-zinc-400">
              <span>$5M</span>
              <span>$250M</span>
              <span>$500M+</span>
            </div>
          </div>

          {/* Slider 2: Estimated Data Inefficiency */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-zinc-300">Estimated Operational / Inventory Friction</span>
              <span className="text-purple-400 font-semibold">{dataWastePercent}% of Revenue</span>
            </div>
            <input
              type="range"
              min="3"
              max="30"
              step="1"
              value={dataWastePercent}
              onChange={(e) => setDataWastePercent(Number(e.target.value))}
              className="w-full accent-purple-500 bg-white/10 h-2 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-[10px] font-mono text-zinc-400">
              <span>3% (Low)</span>
              <span>15% (Average)</span>
              <span>30% (High)</span>
            </div>
          </div>

          {/* Slider 3: Target Model Optimization */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-zinc-300">Causal Strategy Target Efficiency Gain</span>
              <span className="text-cyan-400 font-semibold">{efficiencyGain}% Improvement</span>
            </div>
            <input
              type="range"
              min="10"
              max="65"
              step="5"
              value={efficiencyGain}
              onChange={(e) => setEfficiencyGain(Number(e.target.value))}
              className="w-full accent-cyan-500 bg-white/10 h-2 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-[10px] font-mono text-zinc-400">
              <span>10%</span>
              <span>35% (Standard)</span>
              <span>65% (Aggressive)</span>
            </div>
          </div>
        </div>

        {/* Results Card Column */}
        <div className="bg-gradient-to-br from-blue-950/40 via-purple-950/30 to-black/60 p-5 rounded-2xl border border-blue-500/30 flex flex-col justify-between space-y-4">
          <div>
            <div className="text-[11px] font-mono uppercase text-blue-300 tracking-wider">
              Projected Annual Value
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold font-mono text-white mt-1 text-gradient-accent">
              ${(projectedSavings / 1000000).toFixed(2)}M
            </div>
            <p className="text-[11px] text-zinc-400 mt-1">
              Direct bottom-line margin recovery from optimized decision pipelines.
            </p>
          </div>

          <div className="space-y-2 pt-3 border-t border-white/10 font-mono text-xs">
            <div className="flex justify-between text-zinc-300">
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-purple-400" /> Hours Saved/Year:
              </span>
              <span className="text-white font-semibold">{estimatedHoursSaved.toLocaleString()} hrs</span>
            </div>
            <div className="flex justify-between text-zinc-300">
              <span className="flex items-center gap-1">
                <Zap className="w-3.5 h-3.5 text-cyan-400" /> Projected First-Year ROI:
              </span>
              <span className="text-emerald-400 font-semibold">{roiMultiplier}%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
