import { useNavigate } from 'react-router-dom';
import { LayoutDashboard, FileText, Plus, LogOut, Settings } from 'lucide-react';

export const Dashboard: React.FC = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate('/');
  };

  return (
    <div className="min-h-screen flex bg-slate-950">
      {/* Sidebar sidebar */}
      <aside className="w-64 border-r border-slate-800 bg-slate-900/50 flex flex-col">
        <div className="p-6 border-b border-slate-800 flex items-center gap-3">
          <div className="bg-primary-500 p-2 rounded-lg">
            <LayoutDashboard className="text-white w-5 h-5" />
          </div>
          <span className="font-bold text-lg tracking-tight">Vendor CRM</span>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          <a href="#" className="flex items-center gap-3 bg-primary-500/10 text-primary-400 px-4 py-2.5 rounded-lg font-medium transition-colors">
            <LayoutDashboard className="w-5 h-5" />
            Dashboard
          </a>
          <a href="#" className="flex items-center gap-3 text-slate-400 hover:bg-slate-800/50 hover:text-slate-200 px-4 py-2.5 rounded-lg font-medium transition-colors">
            <FileText className="w-5 h-5" />
            My Forms
          </a>
          <a href="#" className="flex items-center gap-3 text-slate-400 hover:bg-slate-800/50 hover:text-slate-200 px-4 py-2.5 rounded-lg font-medium transition-colors">
            <Settings className="w-5 h-5" />
            Settings
          </a>
        </nav>

        <div className="p-4 border-t border-slate-800">
          <button onClick={handleLogout} className="flex items-center gap-3 text-slate-400 hover:text-red-400 w-full px-4 py-2.5 rounded-lg font-medium transition-colors">
            <LogOut className="w-5 h-5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto relative">
        {/* Background ambient light */}
        <div className="absolute top-0 right-0 w-full h-96 bg-gradient-to-b from-primary-900/10 to-transparent pointer-events-none"></div>

        <header className="px-8 py-6 flex items-center justify-between z-10 relative border-b border-slate-800/50">
          <div>
            <h1 className="text-2xl font-bold text-white">Dashboard Overview</h1>
            <p className="text-slate-400 text-sm mt-1">Manage your forms and view analytics.</p>
          </div>
          <button className="btn-primary flex items-center gap-2">
            <Plus className="w-5 h-5" />
            Create Form
          </button>
        </header>

        <div className="p-8 z-10 relative">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Stats Cards */}
            <div className="glass-panel p-6 rounded-xl flex items-center gap-4 hover:-translate-y-1 transition-transform cursor-default">
              <div className="bg-primary-500/20 p-4 rounded-lg">
                <FileText className="text-primary-400 w-6 h-6" />
              </div>
              <div>
                <p className="text-slate-400 text-sm font-medium">Active Forms</p>
                <p className="text-2xl font-bold text-white">12</p>
              </div>
            </div>
            
            <div className="glass-panel p-6 rounded-xl flex items-center gap-4 hover:-translate-y-1 transition-transform cursor-default">
              <div className="bg-indigo-500/20 p-4 rounded-lg">
                <LayoutDashboard className="text-indigo-400 w-6 h-6" />
              </div>
              <div>
                <p className="text-slate-400 text-sm font-medium">Total Responses</p>
                <p className="text-2xl font-bold text-white">1,248</p>
              </div>
            </div>
            
            <div className="glass-panel p-6 rounded-xl flex items-center gap-4 hover:-translate-y-1 transition-transform cursor-default">
              <div className="bg-emerald-500/20 p-4 rounded-lg">
                <LayoutDashboard className="text-emerald-400 w-6 h-6" />
              </div>
              <div>
                <p className="text-slate-400 text-sm font-medium">Conversion Rate</p>
                <p className="text-2xl font-bold text-white">24.5%</p>
              </div>
            </div>
          </div>

          <div className="mt-8 glass-panel rounded-xl p-6">
            <h2 className="text-lg font-semibold text-white mb-4">Recent Forms</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-slate-900 rounded-lg border border-slate-800">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded bg-slate-800 flex items-center justify-center">
                    <FileText className="w-5 h-5 text-slate-400" />
                  </div>
                  <div>
                    <h3 className="font-medium text-slate-200">Customer Feedback 2026</h3>
                    <p className="text-xs text-slate-500">Updated 2 days ago</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400">Active</span>
                  <button className="text-primary-400 text-sm font-medium hover:text-primary-300">Edit</button>
                </div>
              </div>

              <div className="flex items-center justify-between p-4 bg-slate-900 rounded-lg border border-slate-800">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded bg-slate-800 flex items-center justify-center">
                    <FileText className="w-5 h-5 text-slate-400" />
                  </div>
                  <div>
                    <h3 className="font-medium text-slate-200">Event Registration</h3>
                    <p className="text-xs text-slate-500">Updated 1 week ago</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-slate-500/10 text-slate-400">Draft</span>
                  <button className="text-primary-400 text-sm font-medium hover:text-primary-300">Edit</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
