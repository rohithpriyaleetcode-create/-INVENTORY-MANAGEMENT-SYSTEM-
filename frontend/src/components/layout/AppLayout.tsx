import React from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import { LogOut, LayoutDashboard, Package, List, Users, ArrowLeftRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const AppLayout: React.FC = () => {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navItems = [
    { name: 'Dashboard', path: '/', icon: <LayoutDashboard size={20} /> },
    { name: 'Products', path: '/products', icon: <Package size={20} /> },
    { name: 'Categories', path: '/categories', icon: <List size={20} /> },
    { name: 'Suppliers', path: '/suppliers', icon: <Users size={20} /> },
    { name: 'Stock Operations', path: '/stock', icon: <ArrowLeftRight size={20} /> },
  ];

  return (
    <div className="flex h-screen bg-slate-50/50 text-slate-900 overflow-hidden font-sans">
      
      {/* Sidebar with Glassmorphism */}
      <div className="w-64 relative z-20 m-4 rounded-3xl glass-dark text-white flex flex-col shadow-2xl overflow-hidden border border-white/10">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/20 to-transparent pointer-events-none" />
        
        <div className="p-6 text-2xl font-black tracking-tight text-white z-10 flex items-center space-x-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
            <Package size={18} className="text-white" />
          </div>
          <span>IMS Pro</span>
        </div>
        
        <nav className="flex-1 px-4 space-y-2 overflow-y-auto z-10 mt-6">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link 
                key={item.path}
                to={item.path} 
                className={`relative flex items-center space-x-3 p-3 rounded-xl transition-all duration-300 ease-out overflow-hidden group ${
                  isActive ? 'text-white font-medium' : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {isActive && (
                  <motion.div 
                    layoutId="activeTab"
                    className="absolute inset-0 bg-gradient-to-r from-primary to-secondary opacity-80"
                    initial={false}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <div className="relative z-10">{item.icon}</div>
                <span className="relative z-10">{item.name}</span>
              </Link>
            )
          })}
        </nav>
        
        <div className="p-4 z-10">
          <div className="glass-dark rounded-xl p-4 border border-white/10">
            <div className="mb-4">
              <div className="text-sm font-semibold text-white">{user?.username}</div>
              <div className="text-xs text-primary-foreground/70 tracking-wide font-medium">
                {user?.role.replace('ROLE_', '')}
              </div>
            </div>
            <button 
              onClick={handleLogout}
              className="flex items-center space-x-2 p-2 w-full hover:bg-white/10 rounded-lg transition-colors text-red-300 hover:text-red-200"
            >
              <LogOut size={18} />
              <span className="text-sm font-medium">Logout</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden relative">
        <header className="h-20 flex items-center justify-between px-8 z-10">
          <div>
            <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-800 to-slate-500">
              {navItems.find(i => i.path === location.pathname)?.name || 'Application'}
            </h2>
          </div>
          <div className="flex items-center space-x-4">
            {/* Topbar extras can go here */}
          </div>
        </header>

        <main className="flex-1 overflow-auto px-8 pb-8 relative z-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 15, scale: 0.99 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -15, scale: 0.99 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="h-full"
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
};
