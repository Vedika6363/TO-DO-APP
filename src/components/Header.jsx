import { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { LogOut, Moon, Sun, Search } from 'lucide-react';

export default function Header() {
  const { user, logout, darkMode, toggleDarkMode, searchQuery, setSearchQuery } = useContext(AppContext);

  const handleLogout = () => {
  if (window.confirm("Are you sure you want to logout?")) {
    logout();
  }
};
  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md transition-colors">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center text-white font-bold">T</div>
          <span className="text-xl font-bold text-slate-900 dark:text-white">TaskFlow</span>
        </div>

        {/* Search Input logic */}
        <div className="hidden md:flex items-center bg-slate-100 dark:bg-slate-800 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 w-96">
          <Search size={18} className="text-slate-400" />
          <input 
            type="text" 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search tasks..." 
            className="bg-transparent border-none outline-none px-2 w-full text-sm text-slate-600 dark:text-slate-300" 
          />
        </div>

        <div className="flex items-center gap-2">
          {/* Theme Toggle Button */}
          <button 
            onClick={toggleDarkMode}
            className="p-2 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-all"
          >
            {darkMode ? <Sun size={20} className="text-yellow-400" /> : <Moon size={20} />}
          </button>
          
          <button onClick={logout} className="p-2 text-slate-500 dark:hover:bg-slate-800 rounded-lg">
            <LogOut size={20} />
          </button>
        </div>
      </div>
    </header>
  );
}