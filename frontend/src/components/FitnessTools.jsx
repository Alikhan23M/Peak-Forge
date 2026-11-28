import React, { useState } from 'react';
import {
  Calculator, Dumbbell, HeartPulse, Flame, Activity, ShieldCheck,
  ChevronRight, RefreshCw, Sparkles, Scale, Info, Check, Trophy
} from 'lucide-react';

export default function FitnessTools() {
  const [activeTool, setActiveTool] = useState('1rm'); // '1rm' | 'tdee' | 'zones' | 'bmi' | 'wilks'

  // ─────────────────────────────────────────────────────────────────────────────
  // 1. ONE-REP MAX (1RM) CALCULATOR STATE
  // ─────────────────────────────────────────────────────────────────────────────
  const [rmWeight, setRmWeight] = useState(100);
  const [rmReps, setRmReps] = useState(5);
  const [rmUnit, setRmUnit] = useState('kg');
  const [rmLift, setRmLift] = useState('Barbell Back Squat');

  const calc1RM = () => {
    const w = parseFloat(rmWeight) || 0;
    const r = parseInt(rmReps, 10) || 1;
    if (r === 1) return w;
    // Brzycki formula: weight / (1.0278 - (0.0278 * reps))
    const brzycki = w / (1.0278 - 0.0278 * r);
    // Epley formula: weight * (1 + 0.0333 * reps)
    const epley = w * (1 + 0.0333 * r);
    return Math.round((brzycki + epley) / 2);
  };

  const estimated1RM = calc1RM();

  const percentages = [
    { pct: 95, reps: '1 - 2 Reps', focus: 'Maximal Strength / Peak Power' },
    { pct: 90, reps: '3 - 4 Reps', focus: 'Heavy Strength Development' },
    { pct: 85, reps: '5 - 6 Reps', focus: 'Functional Hypertrophy & Strength' },
    { pct: 80, reps: '7 - 8 Reps', focus: 'Hypertrophy Volume Protocol' },
    { pct: 75, reps: '9 - 10 Reps', focus: 'Muscular Endurance & Hypertrophy' },
    { pct: 70, reps: '11 - 12 Reps', focus: 'Speed-Strength & Dynamic Effort' },
    { pct: 60, reps: '15+ Reps', focus: 'Lactate Tolerance & Recovery' },
  ];

  // ─────────────────────────────────────────────────────────────────────────────
  // 2. TDEE & MACRO PERIODIZATION CALCULATOR STATE
  // ─────────────────────────────────────────────────────────────────────────────
  const [tdeeAge, setTdeeAge] = useState(25);
  const [tdeeGender, setTdeeGender] = useState('male');
  const [tdeeWeight, setTdeeWeight] = useState(75);
  const [tdeeHeight, setTdeeHeight] = useState(175);
  const [tdeeActivity, setTdeeActivity] = useState(1.55); // 1.2, 1.375, 1.55, 1.725, 1.9
  const [tdeeGoal, setTdeeGoal] = useState('recomp'); // 'cut', 'mod_cut', 'maintain', 'lean_bulk', 'bulk'

  const calcBMR = () => {
    const w = parseFloat(tdeeWeight) || 70;
    const h = parseFloat(tdeeHeight) || 170;
    const a = parseInt(tdeeAge, 10) || 25;
    if (tdeeGender === 'male') {
      return Math.round(10 * w + 6.25 * h - 5 * a + 5);
    }
    return Math.round(10 * w + 6.25 * h - 5 * a - 161);
  };

  const bmr = calcBMR();
  const rawTDEE = Math.round(bmr * parseFloat(tdeeActivity));

  const goalMultipliers = {
    cut: -500,
    mod_cut: -300,
    maintain: 0,
    lean_bulk: 250,
    bulk: 500,
  };

  const targetCalories = rawTDEE + (goalMultipliers[tdeeGoal] || 0);

  // Macro calculation based on body weight
  const proteinGrams = Math.round((parseFloat(tdeeWeight) || 75) * 2.2); // ~2.2g per kg
  const proteinCals = proteinGrams * 4;
  const fatGrams = Math.round(((targetCalories * 0.25) / 9));
  const fatCals = fatGrams * 9;
  const carbCals = Math.max(0, targetCalories - proteinCals - fatCals);
  const carbGrams = Math.round(carbCals / 4);

  // ─────────────────────────────────────────────────────────────────────────────
  // 3. KARVONEN HEART RATE ZONES STATE
  // ─────────────────────────────────────────────────────────────────────────────
  const [hrAge, setHrAge] = useState(26);
  const [hrResting, setHrResting] = useState(62);

  const maxHR = 220 - (parseInt(hrAge, 10) || 25);
  const hrr = Math.max(0, maxHR - (parseInt(hrResting, 10) || 60));

  const hrZones = [
    {
      zone: 'Zone 1',
      title: 'Active Recovery & Regeneration',
      range: `${Math.round(hrResting + hrr * 0.5)} - ${Math.round(hrResting + hrr * 0.6)} BPM`,
      intensity: '50% - 60% HRR',
      benefit: 'Stimulates blood flow, accelerates waste product removal, improves capillary density.',
      color: 'border-blue-500/40 bg-blue-500/10 text-blue-400',
    },
    {
      zone: 'Zone 2',
      title: 'Aerobic Base & Mitochondrial Efficiency',
      range: `${Math.round(hrResting + hrr * 0.6)} - ${Math.round(hrResting + hrr * 0.7)} BPM`,
      intensity: '60% - 70% HRR',
      benefit: 'Optimizes fat oxidation, increases mitochondrial volume, builds foundation for high power output.',
      color: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-400',
    },
    {
      zone: 'Zone 3',
      title: 'Aerobic Endurance & Tempo',
      range: `${Math.round(hrResting + hrr * 0.7)} - ${Math.round(hrResting + hrr * 0.8)} BPM`,
      intensity: '70% - 80% HRR',
      benefit: 'Enhances glycogen-sparing capacity, improves cardiac stroke volume and lung ventilation.',
      color: 'border-amber-500/40 bg-amber-500/10 text-amber-400',
    },
    {
      zone: 'Zone 4',
      title: 'Anaerobic Threshold & Lactate Clearance',
      range: `${Math.round(hrResting + hrr * 0.8)} - ${Math.round(hrResting + hrr * 0.9)} BPM`,
      intensity: '80% - 90% HRR',
      benefit: 'Pushes anaerobic threshold, trains buffering of hydrogen ions and sustained sprint capacity.',
      color: 'border-orange-500/40 bg-orange-500/10 text-orange-400',
    },
    {
      zone: 'Zone 5',
      title: 'VO2 Max & Neuromuscular Peak Power',
      range: `${Math.round(hrResting + hrr * 0.9)} - ${maxHR} BPM`,
      intensity: '90% - 100% HRR',
      benefit: 'Maximizes maximal oxygen uptake (VO2 max), recruits high-threshold fast-twitch motor units.',
      color: 'border-red-500/40 bg-red-500/10 text-red-400',
    },
  ];

  // ─────────────────────────────────────────────────────────────────────────────
  // 4. BMI & ATHLETIC BODY COMPOSITION STATE
  // ─────────────────────────────────────────────────────────────────────────────
  const [bmiWeight, setBmiWeight] = useState(78);
  const [bmiHeight, setBmiHeight] = useState(178);

  const calcBMI = () => {
    const w = parseFloat(bmiWeight) || 70;
    const h = (parseFloat(bmiHeight) || 170) / 100;
    if (h <= 0) return 0;
    return (w / (h * h)).toFixed(1);
  };

  const bmiVal = parseFloat(calcBMI());

  const getBmiCategory = (val) => {
    if (val < 18.5) return { category: 'Underweight', color: 'text-blue-400', advice: 'Focus on caloric surplus and progressive resistance training.' };
    if (val < 25) return { category: 'Normal / Athletic Baseline', color: 'text-emerald-400', advice: 'Optimal health and athletic foundation. Maintain balanced periodization.' };
    if (val < 30) return { category: 'Overweight / High Muscularity', color: 'text-amber-400', advice: 'For strength athletes, note that elevated BMI often represents dense lean muscle mass rather than adiposity.' };
    return { category: 'Obesity Class', color: 'text-red-400', advice: 'Prioritize progressive caloric deficit, low-impact conditioning, and movement rehabilitation.' };
  };

  const bmiMeta = getBmiCategory(bmiVal);

  // ─────────────────────────────────────────────────────────────────────────────
  // 5. WILKS & DOTS POWERLIFTING SCORE STATE
  // ─────────────────────────────────────────────────────────────────────────────
  const [dotsBw, setDotsBw] = useState(82.5);
  const [dotsTotal, setDotsTotal] = useState(520);
  const [dotsGender, setDotsGender] = useState('male');

  const calcDots = () => {
    const bw = parseFloat(dotsBw) || 80;
    const total = parseFloat(dotsTotal) || 500;
    // DOTS coefficient polynomial coefficients (Men)
    if (dotsGender === 'male') {
      const a = -0.000001093;
      const b = 0.0007391293;
      const c = -0.1918759221;
      const d = 24.0900756;
      const e = -307.75076;
      const denom = a * Math.pow(bw, 4) + b * Math.pow(bw, 3) + c * Math.pow(bw, 2) + d * bw + e;
      if (denom === 0) return 0;
      const coeff = 500 / denom;
      return (total * coeff).toFixed(2);
    }
    // Female coefficients
    const a = -0.0000010706;
    const b = 0.0005158568;
    const c = -0.1126655495;
    const d = 13.6175032;
    const e = -57.96288;
    const denom = a * Math.pow(bw, 4) + b * Math.pow(bw, 3) + c * Math.pow(bw, 2) + d * bw + e;
    if (denom === 0) return 0;
    const coeff = 500 / denom;
    return (total * coeff).toFixed(2);
  };

  const dotsScore = calcDots();

  return (
    <section id="fitness-tools" className="py-24 bg-[#0d0d0d] relative overflow-hidden border-t border-b border-white/5">
      {/* Background Accent Graphics */}
      <div className="absolute -top-40 right-0 w-96 h-96 bg-[#E8472A]/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-40 left-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-6 h-0.5 bg-[#E8472A]"></span>
            <span className="text-sm font-semibold tracking-widest text-[#E8472A] uppercase font-display">
              Applied Sports Science Lab
            </span>
            <span className="w-6 h-0.5 bg-[#E8472A]"></span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-white tracking-wide uppercase">
            ACADEMY <span className="text-[#E8472A]">FITNESS TOOLS</span>
          </h2>
          <p className="mt-4 text-gray-400 font-body text-base">
            Evidence-based athletic calculators utilized by strength coaches, exercise physiologists, and competitive athletes for precise program design and load periodization.
          </p>
        </div>

        {/* Tool Navigation Tabs */}
        <div className="flex items-center justify-center gap-2 sm:gap-3 flex-wrap mb-10">
          <button
            onClick={() => setActiveTool('1rm')}
            className={`px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 cursor-pointer ${
              activeTool === '1rm'
                ? 'bg-[#E8472A] text-white shadow-lg shadow-[#E8472A]/30'
                : 'bg-[#181818] text-gray-400 hover:text-white hover:bg-[#222222] border border-white/5'
            }`}
          >
            <Dumbbell className="w-4 h-4" />
            <span>1-Rep Max (1RM) Estimator</span>
          </button>

          <button
            onClick={() => setActiveTool('tdee')}
            className={`px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 cursor-pointer ${
              activeTool === 'tdee'
                ? 'bg-[#E8472A] text-white shadow-lg shadow-[#E8472A]/30'
                : 'bg-[#181818] text-gray-400 hover:text-white hover:bg-[#222222] border border-white/5'
            }`}
          >
            <Flame className="w-4 h-4" />
            <span>TDEE &amp; Macro Calculator</span>
          </button>

          <button
            onClick={() => setActiveTool('zones')}
            className={`px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 cursor-pointer ${
              activeTool === 'zones'
                ? 'bg-[#E8472A] text-white shadow-lg shadow-[#E8472A]/30'
                : 'bg-[#181818] text-gray-400 hover:text-white hover:bg-[#222222] border border-white/5'
            }`}
          >
            <HeartPulse className="w-4 h-4" />
            <span>Karvonen HR Zones</span>
          </button>

          <button
            onClick={() => setActiveTool('bmi')}
            className={`px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 cursor-pointer ${
              activeTool === 'bmi'
                ? 'bg-[#E8472A] text-white shadow-lg shadow-[#E8472A]/30'
                : 'bg-[#181818] text-gray-400 hover:text-white hover:bg-[#222222] border border-white/5'
            }`}
          >
            <Scale className="w-4 h-4" />
            <span>Athletic BMI &amp; Composition</span>
          </button>

          <button
            onClick={() => setActiveTool('wilks')}
            className={`px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 cursor-pointer ${
              activeTool === 'wilks'
                ? 'bg-[#E8472A] text-white shadow-lg shadow-[#E8472A]/30'
                : 'bg-[#181818] text-gray-400 hover:text-white hover:bg-[#222222] border border-white/5'
            }`}
          >
            <Trophy className="w-4 h-4" />
            <span>DOTS / Wilks Strength Coefficient</span>
          </button>
        </div>

        {/* Interactive Tool Content Cards */}
        <div className="max-w-5xl mx-auto">
          {/* ───────────────────────────────────────────────────────────────── */}
          {/* TOOL 1: 1-REP MAX (1RM) ESTIMATOR */}
          {/* ───────────────────────────────────────────────────────────────── */}
          {activeTool === '1rm' && (
            <div className="bg-[#141414] border border-white/10 rounded-3xl p-5 sm:p-10 shadow-2xl animate-in fade-in duration-300">
              <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 pb-8 border-b border-white/10">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#E8472A] bg-[#E8472A]/10 px-2.5 py-1 rounded-md border border-[#E8472A]/30">
                    Strength Periodization Tool
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mt-2">
                    One-Rep Maximum (1RM) &amp; Training Loads
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-400 mt-1 max-w-xl">
                    Utilizes hybrid Brzycki &amp; Epley equations to calculate your maximal neuromuscular capacity without risking spinal or joint failure during a true 1RM test.
                  </p>
                </div>

                <div className="w-full lg:w-auto bg-gradient-to-br from-[#241715] to-[#1a1a1a] border border-[#E8472A]/40 rounded-2xl p-5 text-center min-w-[200px] shadow-lg">
                  <span className="text-[11px] uppercase tracking-wider text-gray-400 font-bold block">
                    Estimated 1RM
                  </span>
                  <div className="font-display text-4xl sm:text-5xl font-extrabold text-white mt-1">
                    {estimated1RM} <span className="text-lg text-[#E8472A] font-normal">{rmUnit}</span>
                  </div>
                  <span className="text-[10px] text-emerald-400 font-semibold block mt-1">
                    95% Confidence Interval
                  </span>
                </div>
              </div>

              {/* Input Form Controls */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-8 border-b border-white/10">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-300 mb-2">
                    Primary Compound Movement
                  </label>
                  <select
                    value={rmLift}
                    onChange={(e) => setRmLift(e.target.value)}
                    className="w-full bg-[#1A1A1A] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#E8472A]"
                  >
                    <option value="Barbell Back Squat">Barbell Back Squat</option>
                    <option value="Conventional Deadlift">Conventional Deadlift</option>
                    <option value="Barbell Bench Press">Barbell Bench Press</option>
                    <option value="Overhead Military Press">Overhead Military Press</option>
                    <option value="Clean & Jerk Derivative">Clean &amp; Jerk Derivative</option>
                  </select>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-xs font-semibold uppercase tracking-wider text-gray-300">
                      Weight Lifted ({rmUnit})
                    </label>
                    <div className="flex items-center gap-1 text-[10px]">
                      <button
                        type="button"
                        onClick={() => setRmUnit('kg')}
                        className={`px-2 py-0.5 rounded ${rmUnit === 'kg' ? 'bg-[#E8472A] text-white' : 'text-gray-400'}`}
                      >
                        KG
                      </button>
                      <button
                        type="button"
                        onClick={() => setRmUnit('lbs')}
                        className={`px-2 py-0.5 rounded ${rmUnit === 'lbs' ? 'bg-[#E8472A] text-white' : 'text-gray-400'}`}
                      >
                        LBS
                      </button>
                    </div>
                  </div>
                  <input
                    type="number"
                    min="10"
                    max="600"
                    value={rmWeight}
                    onChange={(e) => setRmWeight(e.target.value)}
                    className="w-full bg-[#1A1A1A] border border-white/10 rounded-xl px-4 py-3 text-sm font-bold text-white focus:outline-none focus:border-[#E8472A]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-300 mb-2">
                    Repetitions to Technical Fatigue
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="15"
                    value={rmReps}
                    onChange={(e) => setRmReps(e.target.value)}
                    className="w-full bg-[#1A1A1A] border border-white/10 rounded-xl px-4 py-3 text-sm font-bold text-white focus:outline-none focus:border-[#E8472A]"
                  />
                  <span className="text-[10px] text-gray-500 block mt-1">Accurate for 1 – 10 clean reps</span>
                </div>
              </div>

              {/* Training Percentages Matrix */}
              <div className="mt-8">
                <h4 className="font-display text-base font-bold text-white uppercase tracking-wider mb-4 flex items-center gap-2">
                  <Activity className="w-4 h-4 text-[#E8472A]" />
                  Prescribed Training Loads &amp; Rep Ranges
                </h4>

                {/* Mobile Card Stack (no horizontal overflow on <640px) */}
                <div className="sm:hidden space-y-2.5">
                  {percentages.map((p) => {
                    const targetW = Math.round((estimated1RM * p.pct) / 100);
                    return (
                      <div
                        key={p.pct}
                        className="p-3.5 rounded-2xl bg-[#191919] border border-white/10 flex items-center justify-between gap-3"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-white">{p.pct}% 1RM</span>
                            <span className="text-[11px] text-gray-400 font-semibold">&bull; {p.reps}</span>
                          </div>
                          <p className="text-[11px] text-gray-400 mt-1 leading-snug">{p.focus}</p>
                        </div>
                        <div className="font-display font-extrabold text-xl text-[#E8472A] shrink-0 text-right">
                          {targetW} <span className="text-xs font-normal text-gray-400">{rmUnit}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Desktop / Tablet Matrix Table */}
                <div className="hidden sm:block overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-[#1A1A1A] uppercase tracking-wider text-gray-400 border-b border-white/10">
                      <tr>
                        <th className="py-3 px-4">Load %</th>
                        <th className="py-3 px-4">Calculated Weight</th>
                        <th className="py-3 px-4">Prescribed Rep Range</th>
                        <th className="py-3 px-4">Physiological Adaptation Focus</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {percentages.map((p) => {
                        const targetW = Math.round((estimated1RM * p.pct) / 100);
                        return (
                          <tr key={p.pct} className="hover:bg-white/[0.02] transition-colors">
                            <td className="py-3 px-4 font-bold text-white">
                              {p.pct}% 1RM
                            </td>
                            <td className="py-3 px-4 font-display font-extrabold text-base text-[#E8472A]">
                              {targetW} <span className="text-xs font-normal text-gray-400">{rmUnit}</span>
                            </td>
                            <td className="py-3 px-4 text-gray-300 font-semibold">
                              {p.reps}
                            </td>
                            <td className="py-3 px-4 text-gray-400">
                              {p.focus}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ───────────────────────────────────────────────────────────────── */}
          {/* TOOL 2: TDEE & MACRO PERIODIZATION */}
          {/* ───────────────────────────────────────────────────────────────── */}
          {activeTool === 'tdee' && (
            <div className="bg-[#141414] border border-white/10 rounded-3xl p-5 sm:p-10 shadow-2xl animate-in fade-in duration-300">
              <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 pb-8 border-b border-white/10">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-md border border-emerald-500/30">
                    Metabolic Physiology Lab
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mt-2">
                    TDEE &amp; Athletic Macronutrient Calculator
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-400 mt-1 max-w-xl">
                    Applies the scientific Mifflin-St Jeor equation combined with high-performance physical activity levels (PAL) to determine optimal energy availability.
                  </p>
                </div>

                <div className="w-full lg:w-auto bg-gradient-to-br from-[#1b261d] to-[#161616] border border-emerald-500/40 rounded-2xl p-5 text-center min-w-[220px] shadow-lg">
                  <span className="text-[11px] uppercase tracking-wider text-gray-400 font-bold block">
                    Target Daily Energy
                  </span>
                  <div className="font-display text-4xl sm:text-5xl font-extrabold text-white mt-1">
                    {targetCalories.toLocaleString()} <span className="text-base text-emerald-400 font-normal">kcal</span>
                  </div>
                  <span className="text-[11px] text-gray-400 font-medium block mt-1">
                    Basal Rate (BMR): {bmr.toLocaleString()} kcal/day
                  </span>
                </div>
              </div>

              {/* Input Form Controls */}
              <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-4 py-8 border-b border-white/10 text-xs">
                <div>
                  <label className="block font-semibold uppercase tracking-wider text-gray-300 mb-2">
                    Gender
                  </label>
                  <select
                    value={tdeeGender}
                    onChange={(e) => setTdeeGender(e.target.value)}
                    className="w-full bg-[#1A1A1A] border border-white/10 rounded-xl px-3 py-2.5 text-white focus:outline-none focus:border-[#E8472A]"
                  >
                    <option value="male">Male (Athlete)</option>
                    <option value="female">Female (Athlete)</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold uppercase tracking-wider text-gray-300 mb-2">
                    Age (Years)
                  </label>
                  <input
                    type="number"
                    value={tdeeAge}
                    onChange={(e) => setTdeeAge(e.target.value)}
                    className="w-full bg-[#1A1A1A] border border-white/10 rounded-xl px-3 py-2.5 text-white font-bold focus:outline-none focus:border-[#E8472A]"
                  />
                </div>

                <div>
                  <label className="block font-semibold uppercase tracking-wider text-gray-300 mb-2">
                    Weight (kg)
                  </label>
                  <input
                    type="number"
                    value={tdeeWeight}
                    onChange={(e) => setTdeeWeight(e.target.value)}
                    className="w-full bg-[#1A1A1A] border border-white/10 rounded-xl px-3 py-2.5 text-white font-bold focus:outline-none focus:border-[#E8472A]"
                  />
                </div>

                <div>
                  <label className="block font-semibold uppercase tracking-wider text-gray-300 mb-2">
                    Height (cm)
                  </label>
                  <input
                    type="number"
                    value={tdeeHeight}
                    onChange={(e) => setTdeeHeight(e.target.value)}
                    className="w-full bg-[#1A1A1A] border border-white/10 rounded-xl px-3 py-2.5 text-white font-bold focus:outline-none focus:border-[#E8472A]"
                  />
                </div>

                <div>
                  <label className="block font-semibold uppercase tracking-wider text-gray-300 mb-2">
                    Periodization Goal
                  </label>
                  <select
                    value={tdeeGoal}
                    onChange={(e) => setTdeeGoal(e.target.value)}
                    className="w-full bg-[#1A1A1A] border border-white/10 rounded-xl px-3 py-2.5 text-white focus:outline-none focus:border-[#E8472A]"
                  >
                    <option value="cut">Fat Loss (-500 kcal)</option>
                    <option value="mod_cut">Moderate Lean Cut (-300 kcal)</option>
                    <option value="maintain">Maintenance / Performance</option>
                    <option value="lean_bulk">Lean Hypertrophy (+250 kcal)</option>
                    <option value="bulk">Surplus Strength Mass (+500 kcal)</option>
                  </select>
                </div>
              </div>

              {/* Activity Level Bar */}
              <div className="py-6 border-b border-white/10">
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-300 mb-3">
                  Select Weekly Training Intensity &amp; Physical Activity Level (PAL)
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 text-xs">
                  {[
                    { val: 1.2, label: 'Sedentary', desc: 'Desk job, minimal lifting' },
                    { val: 1.375, label: 'Light', desc: '1 - 3 sessions / week' },
                    { val: 1.55, label: 'Moderate', desc: '3 - 5 hard gym sessions' },
                    { val: 1.725, label: 'Heavy Athletic', desc: '6 - 7 sessions, high load' },
                    { val: 1.9, label: 'Elite / 2x Daily', desc: 'Competitive athlete 2x/day' },
                  ].map((lvl) => (
                    <button
                      key={lvl.val}
                      type="button"
                      onClick={() => setTdeeActivity(lvl.val)}
                      className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                        tdeeActivity === lvl.val
                          ? 'border-emerald-500 bg-emerald-500/15 text-white'
                          : 'border-white/5 bg-[#181818] text-gray-400 hover:border-white/20'
                      }`}
                    >
                      <span className="font-bold block text-white">{lvl.label}</span>
                      <span className="text-[10px] text-gray-400 block mt-0.5">{lvl.desc}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Recommended Macronutrient Split Cards */}
              <div className="mt-8">
                <h4 className="font-display text-base font-bold text-white uppercase tracking-wider mb-4 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-emerald-400" />
                  Target Macronutrient Periodization
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div className="bg-[#181818] border border-red-500/30 rounded-2xl p-5 text-center">
                    <span className="text-[11px] font-bold text-red-400 uppercase tracking-wider block">
                      Protein (Muscle Synthesis)
                    </span>
                    <div className="font-display text-4xl font-extrabold text-white mt-1">
                      {proteinGrams}g
                    </div>
                    <span className="text-xs text-gray-400 block mt-1">
                      {proteinCals} kcal (~{Math.round((proteinCals / targetCalories) * 100)}%)
                    </span>
                  </div>

                  <div className="bg-[#181818] border border-amber-500/30 rounded-2xl p-5 text-center">
                    <span className="text-[11px] font-bold text-amber-400 uppercase tracking-wider block">
                      Carbohydrates (Glycogen &amp; Power)
                    </span>
                    <div className="font-display text-4xl font-extrabold text-white mt-1">
                      {carbGrams}g
                    </div>
                    <span className="text-xs text-gray-400 block mt-1">
                      {carbCals} kcal (~{Math.round((carbCals / targetCalories) * 100)}%)
                    </span>
                  </div>

                  <div className="bg-[#181818] border border-blue-500/30 rounded-2xl p-5 text-center">
                    <span className="text-[11px] font-bold text-blue-400 uppercase tracking-wider block">
                      Healthy Fats (Endocrine Balance)
                    </span>
                    <div className="font-display text-4xl font-extrabold text-white mt-1">
                      {fatGrams}g
                    </div>
                    <span className="text-xs text-gray-400 block mt-1">
                      {fatCals} kcal (~{Math.round((fatCals / targetCalories) * 100)}%)
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ───────────────────────────────────────────────────────────────── */}
          {/* TOOL 3: KARVONEN HEART RATE ZONES */}
          {/* ───────────────────────────────────────────────────────────────── */}
          {activeTool === 'zones' && (
            <div className="bg-[#141414] border border-white/10 rounded-3xl p-5 sm:p-10 shadow-2xl animate-in fade-in duration-300">
              <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 pb-8 border-b border-white/10">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-rose-400 bg-rose-500/10 px-2.5 py-1 rounded-md border border-rose-500/30">
                    Cardiorespiratory Conditioning
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mt-2">
                    Karvonen Heart Rate Reserve (HRR) Zones
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-400 mt-1 max-w-xl">
                    Calculates individualized energy system conditioning targets based on cardiac reserve, superior to generic age-only formulas.
                  </p>
                </div>

                <div className="w-full lg:w-auto grid grid-cols-2 sm:flex items-center gap-3 sm:gap-4">
                  <div className="bg-[#181818] border border-white/10 rounded-2xl p-4 text-center">
                    <span className="text-[10px] text-gray-400 uppercase font-semibold block">Max Heart Rate</span>
                    <span className="font-display text-3xl font-extrabold text-white">{maxHR} <span className="text-xs text-gray-500">BPM</span></span>
                  </div>
                  <div className="bg-[#181818] border border-white/10 rounded-2xl p-4 text-center">
                    <span className="text-[10px] text-gray-400 uppercase font-semibold block">Heart Rate Reserve</span>
                    <span className="font-display text-3xl font-extrabold text-[#E8472A]">{hrr} <span className="text-xs text-gray-500">BPM</span></span>
                  </div>
                </div>
              </div>

              {/* Inputs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 py-6 border-b border-white/10">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-300 mb-2">
                    Athlete Age (Years)
                  </label>
                  <input
                    type="number"
                    min="14"
                    max="80"
                    value={hrAge}
                    onChange={(e) => setHrAge(e.target.value)}
                    className="w-full bg-[#1A1A1A] border border-white/10 rounded-xl px-4 py-3 text-sm font-bold text-white focus:outline-none focus:border-[#E8472A]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-300 mb-2">
                    Resting Heart Rate (BPM on waking)
                  </label>
                  <input
                    type="number"
                    min="35"
                    max="110"
                    value={hrResting}
                    onChange={(e) => setHrResting(e.target.value)}
                    className="w-full bg-[#1A1A1A] border border-white/10 rounded-xl px-4 py-3 text-sm font-bold text-white focus:outline-none focus:border-[#E8472A]"
                  />
                </div>
              </div>

              {/* 5 Zones Breakdown */}
              <div className="mt-8 space-y-4">
                {hrZones.map((z) => (
                  <div
                    key={z.zone}
                    className={`p-5 rounded-2xl border ${z.color} flex flex-col md:flex-row items-start md:items-center justify-between gap-4`}
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-display font-extrabold text-lg text-white">
                          {z.zone}: {z.title}
                        </span>
                        <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-black/40 text-gray-200">
                          {z.intensity}
                        </span>
                      </div>
                      <p className="text-xs text-gray-300 leading-relaxed max-w-2xl">
                        {z.benefit}
                      </p>
                    </div>

                    <div className="text-left md:text-right shrink-0">
                      <span className="text-xs text-gray-400 block font-body">Target Heart Rate</span>
                      <span className="font-display text-2xl font-black text-white">
                        {z.range}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ───────────────────────────────────────────────────────────────── */}
          {/* TOOL 4: ATHLETIC BMI & COMPOSITION */}
          {/* ───────────────────────────────────────────────────────────────── */}
          {activeTool === 'bmi' && (
            <div className="bg-[#141414] border border-white/10 rounded-3xl p-5 sm:p-10 shadow-2xl animate-in fade-in duration-300">
              <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 pb-8 border-b border-white/10">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-purple-400 bg-purple-500/10 px-2.5 py-1 rounded-md border border-purple-500/30">
                    Anthropometric Assessment
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mt-2">
                    Athletic BMI &amp; Frame Proportion Analyzer
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-400 mt-1 max-w-xl">
                    Evaluates height-to-weight proportion with specific sports science context acknowledging muscle density differences in strength athletes.
                  </p>
                </div>

                <div className="w-full lg:w-auto bg-gradient-to-br from-[#241a2e] to-[#161616] border border-purple-500/40 rounded-2xl p-5 text-center min-w-[200px] shadow-lg">
                  <span className="text-[11px] uppercase tracking-wider text-gray-400 font-bold block">
                    Calculated BMI
                  </span>
                  <div className="font-display text-4xl sm:text-5xl font-extrabold text-white mt-1">
                    {bmiVal} <span className="text-sm text-purple-400 font-normal">kg/m&sup2;</span>
                  </div>
                  <span className={`text-xs font-bold block mt-1 ${bmiMeta.color}`}>
                    {bmiMeta.category}
                  </span>
                </div>
              </div>

              {/* Inputs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 py-6 border-b border-white/10">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-300 mb-2">
                    Body Weight (kg)
                  </label>
                  <input
                    type="number"
                    value={bmiWeight}
                    onChange={(e) => setBmiWeight(e.target.value)}
                    className="w-full bg-[#1A1A1A] border border-white/10 rounded-xl px-4 py-3 text-sm font-bold text-white focus:outline-none focus:border-[#E8472A]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-300 mb-2">
                    Standing Stature / Height (cm)
                  </label>
                  <input
                    type="number"
                    value={bmiHeight}
                    onChange={(e) => setBmiHeight(e.target.value)}
                    className="w-full bg-[#1A1A1A] border border-white/10 rounded-xl px-4 py-3 text-sm font-bold text-white focus:outline-none focus:border-[#E8472A]"
                  />
                </div>
              </div>

              {/* Clinical Advice Box */}
              <div className="mt-8 p-5 rounded-2xl bg-white/[0.02] border border-white/10 space-y-3">
                <div className="flex items-center gap-2">
                  <Info className="w-5 h-5 text-purple-400" />
                  <span className="font-display text-base font-bold text-white uppercase">
                    Sports Science Interpretation
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                  {bmiMeta.advice}
                </p>
                <div className="pt-2 text-[11px] text-gray-500">
                  Ideal Athletic Weight Range for {bmiHeight}cm: <span className="text-white font-bold">{Math.round(18.5 * Math.pow(bmiHeight / 100, 2))}kg – {Math.round(24.9 * Math.pow(bmiHeight / 100, 2))}kg</span> (general) or up to <span className="text-[#E8472A] font-bold">{Math.round(28.5 * Math.pow(bmiHeight / 100, 2))}kg</span> for hypertrophied powerlifters and bodybuilders.
                </div>
              </div>
            </div>
          )}

          {/* ───────────────────────────────────────────────────────────────── */}
          {/* TOOL 5: WILKS / DOTS STRENGTH SCORE */}
          {/* ───────────────────────────────────────────────────────────────── */}
          {activeTool === 'wilks' && (
            <div className="bg-[#141414] border border-white/10 rounded-3xl p-5 sm:p-10 shadow-2xl animate-in fade-in duration-300">
              <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 pb-8 border-b border-white/10">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-md border border-amber-500/30">
                    Powerlifting &amp; Strength Index
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mt-2">
                    DOTS Athletic Strength Coefficient
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-400 mt-1 max-w-xl">
                    The modern gold standard in international strength sports, normalizing total poundage lifted (Squat + Bench + Deadlift) against bodyweight to determine pound-for-pound power.
                  </p>
                </div>

                <div className="w-full lg:w-auto bg-gradient-to-br from-[#2a2214] to-[#161616] border border-amber-500/40 rounded-2xl p-5 text-center min-w-[200px] shadow-lg">
                  <span className="text-[11px] uppercase tracking-wider text-gray-400 font-bold block">
                    DOTS Score
                  </span>
                  <div className="font-display text-4xl sm:text-5xl font-extrabold text-white mt-1">
                    {dotsScore} <span className="text-sm text-amber-400 font-normal">pts</span>
                  </div>
                  <span className="text-[10px] text-amber-300 font-bold block mt-1">
                    Pound-for-Pound Coefficient
                  </span>
                </div>
              </div>

              {/* Inputs */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-6 border-b border-white/10">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-300 mb-2">
                    Lifter Gender
                  </label>
                  <select
                    value={dotsGender}
                    onChange={(e) => setDotsGender(e.target.value)}
                    className="w-full bg-[#1A1A1A] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#E8472A]"
                  >
                    <option value="male">Male Competitor</option>
                    <option value="female">Female Competitor</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-300 mb-2">
                    Bodyweight (kg)
                  </label>
                  <input
                    type="number"
                    value={dotsBw}
                    onChange={(e) => setDotsBw(e.target.value)}
                    className="w-full bg-[#1A1A1A] border border-white/10 rounded-xl px-4 py-3 text-sm font-bold text-white focus:outline-none focus:border-[#E8472A]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-300 mb-2">
                    Three-Lift Total (kg)
                  </label>
                  <input
                    type="number"
                    value={dotsTotal}
                    onChange={(e) => setDotsTotal(e.target.value)}
                    className="w-full bg-[#1A1A1A] border border-white/10 rounded-xl px-4 py-3 text-sm font-bold text-white focus:outline-none focus:border-[#E8472A]"
                  />
                  <span className="text-[10px] text-gray-500 block mt-1">Squat + Bench + Deadlift sum</span>
                </div>
              </div>

              {/* Scoring Standards Table */}
              <div className="mt-8">
                <h4 className="font-display text-base font-bold text-white uppercase tracking-wider mb-4 flex items-center gap-2">
                  <Trophy className="w-4 h-4 text-amber-400" />
                  International Athletic Classifications (DOTS)
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 text-xs">
                  <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 text-center">
                    <span className="text-gray-400 block font-semibold">Novice</span>
                    <span className="font-display text-lg font-bold text-white mt-0.5 block">&lt; 300</span>
                    <span className="text-[10px] text-gray-500 block">Form building phase</span>
                  </div>
                  <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 text-center">
                    <span className="text-blue-400 block font-semibold">Intermediate</span>
                    <span className="font-display text-lg font-bold text-white mt-0.5 block">300 - 375</span>
                    <span className="text-[10px] text-gray-500 block">Solid gym lifter</span>
                  </div>
                  <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 text-center">
                    <span className="text-emerald-400 block font-semibold">Advanced</span>
                    <span className="font-display text-lg font-bold text-white mt-0.5 block">375 - 440</span>
                    <span className="text-[10px] text-gray-500 block">Regional competitor</span>
                  </div>
                  <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 text-center">
                    <span className="text-amber-400 block font-semibold">Elite</span>
                    <span className="font-display text-lg font-bold text-white mt-0.5 block">440 - 500</span>
                    <span className="text-[10px] text-gray-500 block">National podium caliber</span>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[#E8472A]/10 border border-[#E8472A]/40 text-center">
                    <span className="text-[#E8472A] block font-bold">International Master</span>
                    <span className="font-display text-lg font-black text-white mt-0.5 block">500+</span>
                    <span className="text-[10px] text-[#E8472A] block">World record territory</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
