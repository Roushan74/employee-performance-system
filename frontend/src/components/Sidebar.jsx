import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Users, BrainCircuit } from 'lucide-react';

const Sidebar = () => {
  const location = useLocation();
  
  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Employees', path: '/employees', icon: Users },
    { name: 'AI Analysis', path: '/ai-recommendation', icon: BrainCircuit },
  ];

  return (
    <aside className="w-64 bg-white border-r border-gray-200 hidden md:flex flex-col">
      <div className="h-16 flex items-center px-6 border-b border-gray-200">
        <BrainCircuit className="h-6 w-6 text-indigo-600 mr-2" />
        <span className="font-bold text-xl text-gray-900 tracking-tight">AI HR Engine</span>
      </div>
      <nav className="flex-1 py-4 px-3 space-y-1">
        {navItems.map((item) => {
          const isActive = location.pathname.startsWith(item.path);
          const Icon = item.icon;
          return (
            <Link
              key={item.name}
              to={item.path}
              className={`flex items-center px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                isActive 
                  ? 'bg-indigo-50 text-indigo-700 shadow-sm' 
                  : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
              }`}
            >
              <Icon className="h-5 w-5 mr-3 flex-shrink-0" />
              {item.name}
            </Link>
          );
        })}
      </nav>
      
      <div className="p-4 border-t border-gray-200 bg-gray-50/50">
        <div className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-2">Powered By</div>
        <div className="flex items-center text-sm font-semibold text-gray-700">
          <BrainCircuit className="h-4 w-4 mr-1 text-gray-400" /> OpenRouter AI
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
