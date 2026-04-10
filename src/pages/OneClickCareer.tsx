import React, { useState, useEffect } from 'react';
import { useStore } from '../store/useStore';
import { supabase } from '../lib/supabase';
import { 
  Zap, 
  Target, 
  Sparkles, 
  ArrowRight, 
  ShieldCheck, 
  Cpu, 
  Globe, 
  Rocket,
  Lock,
  CheckCircle2,
  Clock,
  Briefcase,
  Search,
  Loader2,
  ThumbsUp,
  ThumbsDown,
  Info,
  ChevronUp,
  ChevronDown
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

export const OneClickCareer: React.FC<{ setActiveTab: (tab: string) => void }> = ({ setActiveTab }) => {
  const { setEngineLaunched, setSelectedJobRole, setTargetCompanies, runGapAnalysis, gapAnalysis, isProfileComplete } = useStore();
  const [step, setStep] = useState<'role' | 'companies' | 'analyzing' | 'complete'>('role');
  const [progress, setProgress] = useState(0);
  const [showInsights, setShowInsights] = useState(false);
  const [relevance, setRelevance] = useState<'relevant' | 'not-relevant' | null>(null);
  const [jobRoles, setJobRoles] = useState<any[]>([]);
  const [selectedRole, setSelectedRole] = useState<any>(null);
  const [selectedCompanies, setSelectedCompanies] = useState<string[]>([]);
  const [loadingRoles, setLoadingRoles] = useState(false);
  const [showSkipWarning, setShowSkipWarning] = useState(false);
  const [isSkipped, setIsSkipped] = useState(false);

  const isComplete = isProfileComplete();

  useEffect(() => {
    if (step === 'role') {
      const fetchRoles = async () => {
        setLoadingRoles(true);
        const { data } = await supabase.from('job_roles').select('*');
        setJobRoles(data || []);
        setLoadingRoles(false);
      };
      fetchRoles();
    }
  }, [step]);

  const startAnalysis = async () => {
    setStep('analyzing');
    setSelectedJobRole(selectedRole);
    setTargetCompanies(selectedCompanies);
    
    // Simulate progress while running analysis
    let p = 0;
    const interval = setInterval(() => {
      p += 2;
      if (p <= 90) setProgress(p);
    }, 100);

    await runGapAnalysis();
    
    clearInterval(interval);
    setProgress(100);
    setTimeout(() => setStep('complete'), 500);
  };

  const handleExecuteRoadmap = () => {
    setEngineLaunched(true);
    setActiveTab('roadmap');
  };

  const companies = ['Google', 'Meta', 'Amazon', 'Apple', 'Microsoft', 'Netflix', 'Stripe', 'Airbnb', 'Uber', 'Tesla'];

  const analysisSteps = [
    { title: 'Neural Profile Sync', detail: 'Aligning your skills with global market demand...' },
    { title: 'Market Intelligence Scan', detail: 'Analyzing 1.2M+ job openings in real-time...' },
    { title: 'Trajectory Optimization', detail: 'Calculating the highest ROI career paths...' },
    { title: 'Opportunity Generation', detail: 'Finalizing your personalized career strategy...' }
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-12 animate-in fade-in duration-700">
      {!isComplete && !isSkipped ? (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative group"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10 blur-[120px] rounded-full"></div>
          <div className="relative bg-surface-container-low rounded-[3.5rem] border border-white/5 p-12 md:p-24 text-center space-y-10 shadow-2xl overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-error/50 to-transparent"></div>
            
            <AnimatePresence mode="wait">
              {!showSkipWarning ? (
                <motion.div 
                  key="locked-screen"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="space-y-10"
                >
                  <div className="relative mx-auto w-32 h-32">
                    <div className="absolute inset-0 bg-error/20 blur-3xl rounded-full animate-pulse"></div>
                    <div className="relative w-full h-full bg-surface-container-highest rounded-[2.5rem] border border-error/20 flex items-center justify-center shadow-2xl">
                      <Lock className="w-14 h-14 text-error" />
                    </div>
                  </div>

                  <div className="space-y-6 max-w-2xl mx-auto">
                    <h2 className="text-5xl font-black text-on-surface tracking-tighter leading-tight">
                      Neural Engine <span className="text-error">Locked</span>
                    </h2>
                    <p className="text-on-surface-variant text-xl leading-relaxed font-medium">
                      Your career trajectory requires a baseline. To calculate accurate <span className="text-primary font-bold">Skill Gaps</span> and generate your <span className="text-secondary font-bold">Roadmap</span>, you must first populate your profile data.
                    </p>
                    <div className="flex flex-wrap justify-center gap-4 pt-4">
                      {['Skills Inventory', 'Work Experience', 'Career Summary'].map((item, i) => (
                        <div key={i} className="flex items-center gap-2 px-4 py-2 bg-surface-container-highest rounded-full border border-white/5 text-xs font-bold text-outline">
                          <div className="w-1.5 h-1.5 rounded-full bg-error/50"></div>
                          {item}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col md:flex-row justify-center gap-6 pt-4">
                    <button 
                      onClick={() => setActiveTab('cv-builder')}
                      className="group relative bg-primary text-on-primary px-14 py-6 rounded-[2rem] font-black text-xl shadow-2xl shadow-primary/30 hover:scale-105 active:scale-95 transition-all flex items-center gap-4 overflow-hidden"
                    >
                      <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
                      <span className="relative z-10">Build Your CV First</span>
                      <ArrowRight className="relative z-10 w-6 h-6 group-hover:translate-x-1 transition-transform" />
                    </button>

                    <button 
                      onClick={() => setShowSkipWarning(true)}
                      className="group relative bg-surface-container-highest text-on-surface px-14 py-6 rounded-[2rem] font-black text-xl border border-white/5 hover:bg-white/5 transition-all flex items-center gap-4 overflow-hidden"
                    >
                      <span className="relative z-10">Skip Step</span>
                    </button>
                  </div>

                  <p className="text-outline text-xs font-medium tracking-widest uppercase">
                    Required for AI Trajectory Calculation
                  </p>
                </motion.div>
              ) : (
                <motion.div 
                  key="warning-screen"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="space-y-10 py-12"
                >
                  <div className="relative mx-auto w-24 h-24">
                    <div className="absolute inset-0 bg-warning/20 blur-3xl rounded-full animate-pulse"></div>
                    <div className="relative w-full h-full bg-surface-container-highest rounded-[2rem] border border-warning/20 flex items-center justify-center shadow-2xl">
                      <Info className="w-10 h-10 text-warning" />
                    </div>
                  </div>

                  <div className="space-y-4 max-w-xl mx-auto">
                    <h3 className="text-3xl font-black text-on-surface tracking-tight">Wait, are you sure?</h3>
                    <p className="text-on-surface-variant text-lg leading-relaxed font-medium">
                      Skipping this step will significantly affect your <span className="text-warning font-bold">Skill Statistics</span> and the accuracy of the Neural Engine's recommendations.
                    </p>
                  </div>

                  <div className="flex flex-col md:flex-row justify-center gap-4 pt-4">
                    <button 
                      onClick={() => setIsSkipped(true)}
                      className="px-10 py-4 bg-warning/10 text-warning border border-warning/20 rounded-2xl font-black text-sm hover:bg-warning/20 transition-all"
                    >
                      Skip (I don't care)
                    </button>
                    <button 
                      onClick={() => setShowSkipWarning(false)}
                      className="px-10 py-4 bg-primary text-on-primary rounded-2xl font-black text-sm shadow-xl shadow-primary/20 hover:scale-105 transition-all"
                    >
                      Back (I'm still thinking)
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      ) : (
        <>
          {/* Hero Section */}
      <div className="relative rounded-[3rem] overflow-hidden bg-surface-container-low border border-white/5 p-12 md:p-20 text-center space-y-8">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_0%,rgba(192,193,255,0.08),transparent_50%)]"></div>
        
        <div className="relative z-10 space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-full border border-primary/20">
            <Sparkles className="w-4 h-4" />
            <span className="text-xs font-black uppercase tracking-widest">Next-Gen Career Engine</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-on-surface tracking-tighter leading-none">
            One-Click <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-tertiary">Career Transformation</span>
          </h1>
          
          <div className="pt-8 max-w-2xl mx-auto">
            <AnimatePresence mode="wait">
              {step === 'role' && (
                <motion.div 
                  key="role-selection"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="space-y-6"
                >
                  <h3 className="text-2xl font-bold text-on-surface">Select Your Target Role</h3>
                  {loadingRoles ? (
                    <div className="flex justify-center py-12">
                      <Loader2 className="w-8 h-8 animate-spin text-primary" />
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {jobRoles.map((role) => (
                        <button
                          key={role.id}
                          onClick={() => setSelectedRole(role)}
                          className={cn(
                            "p-4 rounded-2xl border transition-all text-sm font-bold",
                            selectedRole?.id === role.id 
                              ? "bg-primary text-on-primary border-primary shadow-lg shadow-primary/20" 
                              : "bg-surface-container-high text-on-surface border-white/5 hover:bg-surface-container-highest"
                          )}
                        >
                          {role.name}
                        </button>
                      ))}
                    </div>
                  )}
                  <button 
                    disabled={!selectedRole}
                    onClick={() => setStep('companies')}
                    className="bg-primary hover:bg-primary/90 disabled:opacity-50 text-on-primary font-black px-12 py-4 rounded-2xl transition-all flex items-center gap-2 mx-auto"
                  >
                    Next Step <ArrowRight className="w-5 h-5" />
                  </button>
                </motion.div>
              )}

              {step === 'companies' && (
                <motion.div 
                  key="company-selection"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="space-y-6"
                >
                  <h3 className="text-2xl font-bold text-on-surface">Select Target Companies (1-5)</h3>
                  <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                    {companies.map((company) => (
                      <button
                        key={company}
                        onClick={() => {
                          if (selectedCompanies.includes(company)) {
                            setSelectedCompanies(selectedCompanies.filter(c => c !== company));
                          } else if (selectedCompanies.length < 5) {
                            setSelectedCompanies([...selectedCompanies, company]);
                          }
                        }}
                        className={cn(
                          "p-4 rounded-2xl border transition-all text-xs font-bold",
                          selectedCompanies.includes(company)
                            ? "bg-secondary text-on-secondary border-secondary shadow-lg shadow-secondary/20" 
                            : "bg-surface-container-high text-on-surface border-white/5 hover:bg-surface-container-highest"
                        )}
                      >
                        {company}
                      </button>
                    ))}
                  </div>
                  <div className="flex gap-4 justify-center">
                    <button 
                      onClick={() => setStep('role')}
                      className="bg-surface-container-high text-on-surface font-black px-8 py-4 rounded-2xl border border-white/5"
                    >
                      Back
                    </button>
                    <button 
                      disabled={selectedCompanies.length === 0}
                      onClick={startAnalysis}
                      className="bg-primary hover:bg-primary/90 disabled:opacity-50 text-on-primary font-black px-12 py-4 rounded-2xl shadow-2xl shadow-primary/30 transition-all flex items-center gap-2"
                    >
                      Launch Engine <Rocket className="w-5 h-5" />
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 'analyzing' && (
                <motion.div 
                  key="analyzing-ui"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="space-y-8 max-w-md mx-auto"
                >
                  <div className="flex justify-between text-xs font-black uppercase tracking-widest text-outline">
                    <span>Engine Status: Active</span>
                    <span>{progress}%</span>
                  </div>
                  <div className="h-3 w-full bg-surface-container-highest rounded-full overflow-hidden border border-white/5">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${progress}%` }}
                      className="h-full bg-gradient-to-r from-primary via-secondary to-tertiary"
                    />
                  </div>
                  <div className="space-y-2">
                    <p className="text-lg font-bold text-on-surface">
                      {progress < 25 ? analysisSteps[0].title : 
                       progress < 50 ? analysisSteps[1].title : 
                       progress < 75 ? analysisSteps[2].title : 
                       analysisSteps[3].title}
                    </p>
                    <p className="text-sm text-outline">
                      {progress < 25 ? analysisSteps[0].detail : 
                       progress < 50 ? analysisSteps[1].detail : 
                       progress < 75 ? analysisSteps[2].detail : 
                       analysisSteps[3].detail}
                    </p>
                  </div>
                </motion.div>
              )}

              {step === 'complete' && (
                <motion.div 
                  key="complete-ui"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-8 max-w-2xl mx-auto"
                >
                  <div className="w-20 h-20 bg-secondary rounded-full flex items-center justify-center mx-auto text-on-secondary shadow-2xl shadow-secondary/20">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-3xl font-black text-on-surface">Strategy Finalized</h3>
                    <p className="text-on-surface-variant font-medium">Your neural-optimized career path to {selectedRole?.name} at {selectedCompanies.join(', ')} is ready.</p>
                  </div>

                  {/* Gap Analysis Dropdown */}
                  <div className="bg-surface-container-high rounded-3xl border border-white/5 overflow-hidden text-left">
                    <button 
                      onClick={() => setShowInsights(!showInsights)}
                      className="w-full p-6 flex items-center justify-between hover:bg-surface-container-highest transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                          <Target className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-on-surface">Neural Gap Analysis</p>
                          <p className="text-[10px] text-outline font-black uppercase tracking-widest">Review your skill deficits</p>
                        </div>
                      </div>
                      {showInsights ? <ChevronUp className="w-5 h-5 text-outline" /> : <ChevronDown className="w-5 h-5 text-outline" />}
                    </button>

                    <AnimatePresence>
                      {showInsights && (
                        <motion.div 
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="px-6 pb-8 border-t border-white/5"
                        >
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-6">
                            {gapAnalysis?.slice(0, 3).map((item, i) => (
                              <div key={i} className="bg-surface-container-highest p-5 rounded-2xl border border-white/5 space-y-2">
                                <p className="text-[10px] font-black uppercase tracking-widest text-outline">{item.name}</p>
                                <p className="text-xl font-black text-primary">{item.gap}% Gap</p>
                                <p className="text-[10px] text-on-surface-variant leading-tight">Priority: {item.priority}</p>
                              </div>
                            ))}
                          </div>
                          
                          <div className="mt-6 pt-6 border-t border-white/5 space-y-4">
                            <p className="text-xs font-bold text-on-surface-variant uppercase tracking-widest">Is this strategy relevant to your goals?</p>
                            <div className="flex gap-4">
                              <button 
                                onClick={() => setRelevance('relevant')}
                                className={cn(
                                  "flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-bold transition-all text-xs",
                                  relevance === 'relevant' ? "bg-primary text-on-primary" : "bg-surface-container-highest text-on-surface hover:bg-primary/20"
                                )}
                              >
                                <ThumbsUp className="w-3 h-3" /> Relevant
                              </button>
                              <button 
                                onClick={() => setRelevance('not-relevant')}
                                className={cn(
                                  "flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-bold transition-all text-xs",
                                  relevance === 'not-relevant' ? "bg-error text-on-error" : "bg-surface-container-highest text-on-surface hover:bg-error/20"
                                )}
                              >
                                <ThumbsDown className="w-3 h-3" /> Not Relevant
                              </button>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <div className="pt-4">
                    <button 
                      onClick={handleExecuteRoadmap}
                      className="w-full py-5 bg-primary text-on-primary font-black rounded-2xl shadow-2xl shadow-primary/30 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3 text-lg"
                    >
                      Execute Roadmap <ArrowRight className="w-6 h-6" />
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { icon: Target, title: 'Precision Matching', detail: '99.8% accuracy in aligning your profile with role requirements.', color: 'text-primary' },
          { icon: ShieldCheck, title: 'Verified Roles', detail: 'Only Tier-1, vetted opportunities from global tech leaders.', color: 'text-secondary' },
          { icon: Cpu, title: 'Neural Optimization', detail: 'Continuous profile refinement based on real-time market feedback.', color: 'text-tertiary' }
        ].map((feature, i) => (
          <div key={i} className="bg-surface-container-low p-8 rounded-[2rem] border border-white/5 space-y-4 hover:bg-surface-container-high transition-all group">
            <div className={cn("w-12 h-12 rounded-xl bg-surface-container-highest flex items-center justify-center transition-transform group-hover:scale-110", feature.color)}>
              <feature.icon className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-on-surface">{feature.title}</h3>
            <p className="text-on-surface-variant text-sm leading-relaxed">{feature.detail}</p>
          </div>
        ))}
      </div>

      {/* Stats Section */}
      <div className="bg-surface-container-low rounded-[2.5rem] p-10 border border-white/5 flex flex-col md:flex-row items-center justify-around gap-10">
        <div className="text-center">
          <p className="text-4xl font-black text-primary mb-1">12.4k</p>
          <p className="text-[10px] font-black uppercase tracking-widest text-outline">Successful Placements</p>
        </div>
        <div className="h-12 w-[1px] bg-outline-variant/20 hidden md:block"></div>
        <div className="text-center">
          <p className="text-4xl font-black text-secondary mb-1">$210k</p>
          <p className="text-[10px] font-black uppercase tracking-widest text-outline">Avg. Salary Increase</p>
        </div>
        <div className="h-12 w-[1px] bg-outline-variant/20 hidden md:block"></div>
        <div className="text-center">
          <p className="text-4xl font-black text-tertiary mb-1">14 Days</p>
          <p className="text-[10px] font-black uppercase tracking-widest text-outline">Avg. Time to Employed</p>
        </div>
      </div>
    </>
  )}
</div>
);
};

