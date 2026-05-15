import { useState, useMemo } from 'react';
import { 
  Search, 
  TrendingUp, 
  Users, 
  MapPin, 
  Clock, 
  BarChart3, 
  AlertCircle, 
  CheckCircle2, 
  Building2, 
  ArrowUpRight,
  Filter,
  DollarSign,
  Maximize2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Data Model ---
interface Project {
  id: number;
  name: string;
  location: string;
  hub: 'Alamein' | 'Alexandria' | 'North Coast';
  budget: number; // in Billion EGP
  completion: number; // percentage
  area?: string;
  team: number;
  status: 'Active' | 'Finalizing' | 'Initiating' | 'Delayed';
}

const PROJECTS: Project[] = [
  // Alamein Hub
  { id: 1, name: "New Alamein Towers", location: "Alamein", hub: "Alamein", budget: 73.5, completion: 79.8, area: "165,842 SQM", team: 48, status: 'Active' },
  { id: 2, name: "Latin District", location: "Alamein", hub: "Alamein", budget: 40.0, completion: 76.4, area: "404 Feddans", team: 21, status: 'Active' },
  { id: 3, name: "Heritage City (Old City)", location: "Alamein", hub: "Alamein", budget: 11.4, completion: 78.0, area: "1.09M SQM", team: 8, status: 'Active' },
  { id: 4, name: "Arab Academy Hub", location: "Alamein", hub: "Alamein", budget: 4.0, completion: 97.0, area: "280,000 SQM", team: 5, status: 'Finalizing' },
  
  // Alexandria Hub
  { id: 5, name: "Borg El Arab Int. Airport", location: "Alexandria", hub: "Alexandria", budget: 3.4, completion: 97.0, area: "36,000 SQM (Terminal)", team: 8, status: 'Finalizing' },
  { id: 6, name: "Alex West Portfolio", location: "Alexandria", hub: "Alexandria", budget: 16.0, completion: 39.0, area: "411,000 SQM", team: 22, status: 'Active' },
  { id: 7, name: "Yeast Production Factory", location: "Alexandria", hub: "Alexandria", budget: 1.2, completion: 34.0, area: "23,232 SQM", team: 14, status: 'Active' },
  { id: 8, name: "Palm Hills Alexandria", location: "Alexandria", hub: "Alexandria", budget: 2.7, completion: 56.4, area: "639,000 SQM", team: 7, status: 'Active' },
  
  // North Coast Hub
  { id: 9, name: "Silver Sands Bay", location: "North Coast", hub: "North Coast", budget: 40.0, completion: 76.0, area: "506 Feddans", team: 19, status: 'Active' },
  { id: 10, name: "Marassi Resort", location: "North Coast", hub: "North Coast", budget: 8.2, completion: 99.0, area: "6.25M SQM", team: 42, status: 'Finalizing' },
  { id: 11, name: "Katameya Coast", location: "North Coast", hub: "North Coast", budget: 4.2, completion: 70.7, area: "205 Feddans", team: 13, status: 'Active' },
  { id: 12, name: "Hacienda Waters", location: "North Coast", hub: "North Coast", budget: 15.0, completion: 2.0, area: "161 Feddans", team: 7, status: 'Initiating' },
  { id: 13, name: "Hacienda Sidi Heneish", location: "North Coast", hub: "North Coast", budget: 40.0, completion: 5.0, area: "420 Feddans", team: 15, status: 'Initiating' },
  { id: 14, name: "El Dabaa NPP Housing", location: "North Coast", hub: "North Coast", budget: 6.5, completion: 82.0, area: "120 Feddans", team: 11, status: 'Active' },
];

export default function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState<'budget' | 'completion' | 'name'>('budget');
  const [hubFilter, setHubFilter] = useState<string>('all');

  const filteredProjects = useMemo(() => {
    return PROJECTS
      .filter(p => 
        (p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
         p.location.toLowerCase().includes(searchTerm.toLowerCase())) &&
        (hubFilter === 'all' || p.hub === hubFilter)
      )
      .sort((a, b) => {
        if (sortBy === 'budget') return b.budget - a.budget;
        if (sortBy === 'completion') return b.completion - a.completion;
        return a.name.localeCompare(b.name);
      });
  }, [searchTerm, sortBy, hubFilter]);

  return (
    <div className="min-h-screen flex flex-col font-sans">
      {/* --- Executive Terminal Header --- */}
      <header className="bg-ecg-navy text-white px-8 py-6 shadow-2xl sticky top-0 z-50 overflow-hidden border-b border-white/10">
        <div className="absolute top-0 right-0 w-1/3 h-full opacity-10 pointer-events-none">
          <svg viewBox="0 0 100 100" className="w-full h-full text-white fill-current">
            <path d="M0 0 L100 0 L100 100 Z" />
          </svg>
        </div>
        
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-white/10 rounded-lg border border-white/20">
              <Building2 className="w-8 h-8 text-ecg-emerald" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight">ECG</h1>
              <p className="text-ecg-slate text-xs uppercase tracking-widest font-semibold">Engineering Consultants Group</p>
              <div className="mt-1 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-ecg-emerald animate-pulse" />
                <span className="text-[10px] text-ecg-emerald font-mono uppercase">Internal Executive Terminal // Active</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 w-full md:w-auto">
            <KPIChip label="Total Portfolio" value="211B" unit="EGP" icon={<DollarSign className="w-4 h-4" />} color="text-ecg-emerald" />
            <KPIChip label="Workforce" value="193" unit="Engineers" icon={<Users className="w-4 h-4" />} color="text-blue-400" />
            <KPIChip label="Active Sites" value="16" unit="Projects" icon={<MapPin className="w-4 h-4" />} color="text-orange-400" />
            <KPIChip label="Completion Avg" value="72" unit="%" icon={<BarChart3 className="w-4 h-4" />} color="text-ecg-emerald" />
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto w-full px-8 py-8 space-y-8">
        {/* --- Analytical Control Panel --- */}
        <section className="grid grid-cols-1 xl:grid-cols-4 gap-8">
          
          {/* Filtering & Search Sidebar */}
          <div className="xl:col-span-1 space-y-6">
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
              <h3 className="text-sm font-bold uppercase tracking-wider text-ecg-slate mb-4 flex items-center gap-2">
                <Filter className="w-4 h-4" /> Database Filters
              </h3>
              <div className="space-y-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input 
                    type="text" 
                    placeholder="Search Projects..." 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-ecg-navy/10 focus:border-ecg-navy transition-all text-sm"
                  />
                </div>
                
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase text-ecg-slate tracking-widest pl-1">Hub Selection</label>
                  <select 
                    value={hubFilter}
                    onChange={(e) => setHubFilter(e.target.value)}
                    className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none"
                  >
                    <option value="all">Global Portfolio</option>
                    <option value="Alamein">Alamein Hub</option>
                    <option value="Alexandria">Alexandria Hub</option>
                    <option value="North Coast">North Coast Portfolio</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase text-ecg-slate tracking-widest pl-1">Sort Intelligence</label>
                  <div className="flex gap-2">
                    <SortButton active={sortBy === 'budget'} onClick={() => setSortBy('budget')} label="Budget" />
                    <SortButton active={sortBy === 'completion'} onClick={() => setSortBy('completion')} label="Progress" />
                  </div>
                </div>
              </div>
            </div>

            {/* PMO Metrics Panel */}
            <div className="bg-ecg-navy text-white p-6 rounded-xl border border-white/10 shadow-xl overflow-hidden relative">
              <div className="absolute bottom-0 right-0 w-32 h-32 bg-ecg-emerald/10 blur-3xl rounded-full" />
              <h3 className="text-sm font-bold uppercase tracking-wider text-ecg-emerald mb-6 flex items-center gap-2">
                <BarChart3 className="w-4 h-4" /> PMO Internal Controls
              </h3>
              <div className="space-y-6 relative">
                <InternalMetric label="Time Management" score={94} color="bg-ecg-emerald" />
                <InternalMetric label="Quality PQP" score={89} color="bg-blue-400" />
                <InternalMetric label="Contract Admin" score={98} color="bg-ecg-emerald" />
                <InternalMetric label="HSE Safety Logs" score={92} color="bg-ecg-emerald" />
              </div>
              <div className="mt-8 pt-6 border-t border-white/10">
                <p className="text-[10px] text-ecg-slate uppercase font-mono leading-relaxed">
                  // Records updated: 2024-Q3<br />
                  // Source: PMO Master Database<br />
                  // Security: Internal Exec Only
                </p>
              </div>
            </div>
          </div>

          {/* Project Database Grid */}
          <div className="xl:col-span-3">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold flex items-center gap-3">
                <ArrowUpRight className="w-6 h-6 text-ecg-emerald" />
                Critical Project Infrastructure
                <span className="text-xs font-normal text-ecg-slate ml-2 px-2 py-1 bg-slate-100 rounded-full">
                  {filteredProjects.length} Results
                </span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <AnimatePresence mode="popLayout">
                {filteredProjects.map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </AnimatePresence>
            </div>
          </div>

        </section>
      </main>

      {/* --- Footer Status Bar --- */}
      <footer className="bg-white border-t border-slate-200 px-8 py-4 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] font-mono uppercase tracking-widest text-ecg-slate">
        <div className="flex items-center gap-6">
          <span>© 2024 Engineering Consultants Group S.A.</span>
          <span className="hidden sm:inline">|</span>
          <span className="text-ecg-navy font-bold">Confidential Executive Asset</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-ecg-emerald" />
            Satellite Sync Active
          </span>
          <span className="opacity-50">v4.2.1-EXECUTIVE</span>
        </div>
      </footer>
    </div>
  );
}

// --- Subcomponents ---

function KPIChip({ label, value, unit, icon, color }: { label: string, value: string, unit: string, icon: any, color: string }) {
  return (
    <div className="bg-white/5 border border-white/10 p-3 rounded-lg flex items-center gap-4 group hover:bg-white/10 transition-colors">
      <div className={`p-2 rounded bg-white/5 ${color}`}>
        {icon}
      </div>
      <div>
        <p className="text-[9px] uppercase tracking-wider text-ecg-slate font-bold">{label}</p>
        <p className="text-lg font-bold leading-none mt-1">
          {value}<span className="text-[10px] ml-1 font-normal text-ecg-slate">{unit}</span>
        </p>
      </div>
    </div>
  );
}

function SortButton({ active, label, onClick }: { active: boolean, label: string, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={`flex-1 py-2 text-[10px] font-bold uppercase tracking-widest rounded-lg border transition-all ${
        active 
          ? 'bg-ecg-navy text-white border-ecg-navy' 
          : 'bg-white text-ecg-slate border-slate-200 hover:border-ecg-slate'
      }`}
    >
      {label}
    </button>
  );
}

function InternalMetric({ label, score, color }: { label: string, score: number, color: string }) {
  return (
    <div className="space-y-1.5">
      <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-wider">
        <span className="text-ecg-slate group-hover:text-white transition-colors">{label}</span>
        <span className={score >= 90 ? 'text-ecg-emerald' : 'text-blue-400'}>{score}%</span>
      </div>
      <div className="h-1 bg-white/10 rounded-full overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${score}%` }}
          className={`h-full ${color}`}
        />
      </div>
    </div>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const isHighBudget = project.budget > 20;
  
  return (
    <motion.div 
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="group bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-xl hover:border-ecg-navy/20 transition-all overflow-hidden flex flex-col"
    >
      <div className="p-5 flex-1 space-y-4">
        <div className="flex justify-between items-start">
          <div className="space-y-1">
            <h4 className="font-bold text-lg leading-tight group-hover:text-ecg-navy transition-colors">{project.name}</h4>
            <div className="flex items-center gap-2 text-ecg-slate">
              <MapPin className="w-3.5 h-3.5" />
              <span className="text-[11px] font-medium uppercase tracking-wider">{project.location} hub // {project.hub}</span>
            </div>
          </div>
          <StatusBadge status={project.status} />
        </div>

        <div className="grid grid-cols-2 gap-4 pt-2">
          <div className="space-y-0.5">
            <p className="text-[9px] uppercase tracking-widest text-ecg-slate font-bold">Investment</p>
            <p className="text-base font-bold text-ecg-navy">
              {project.budget.toLocaleString()} <span className="text-[10px] font-medium text-ecg-slate">Billion EGP</span>
            </p>
          </div>
          <div className="space-y-0.5 text-right">
            <p className="text-[9px] uppercase tracking-widest text-ecg-slate font-bold">Coverage</p>
            <p className="text-sm font-bold text-ecg-navy">{project.area || 'N/A'}</p>
          </div>
        </div>

        <div className="space-y-2 pt-2">
          <div className="flex justify-between items-end">
            <div className="flex items-center gap-2">
              <BarChart3 className="w-3.5 h-3.5 text-ecg-emerald" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-ecg-navy">Project Execution</span>
            </div>
            <span className="text-lg font-mono font-bold text-ecg-navy">{project.completion}%</span>
          </div>
          <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${project.completion}%` }}
              className={`h-full transition-all duration-1000 ${
                project.completion > 90 ? 'bg-ecg-emerald' : 
                project.completion > 60 ? 'bg-blue-500' : 'bg-orange-500'
              }`}
            />
          </div>
        </div>
      </div>

      <div className="px-5 py-3 bg-slate-50 border-t border-slate-100 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Users className="w-3.5 h-3.5 text-ecg-slate" />
          <span className="text-[10px] font-bold text-ecg-slate uppercase">{project.team} Lead Engineers</span>
        </div>
        <button className="text-[9px] font-bold uppercase tracking-widest flex items-center gap-1 text-ecg-navy hover:text-ecg-emerald transition-colors">
          Full Data <Maximize2 className="w-3 h-3" />
        </button>
      </div>
    </motion.div>
  );
}

function StatusBadge({ status }: { status: Project['status'] }) {
  const styles = {
    'Active': 'bg-emerald-50 text-emerald-700 border-emerald-100',
    'Finalizing': 'bg-blue-50 text-blue-700 border-blue-100',
    'Initiating': 'bg-slate-50 text-slate-700 border-slate-100',
    'Delayed': 'bg-rose-50 text-rose-700 border-rose-100',
  };

  return (
    <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider border ${styles[status]}`}>
      {status}
    </span>
  );
}

