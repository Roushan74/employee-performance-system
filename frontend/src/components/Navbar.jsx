import { useContext } from 'react';
import AuthContext from '../context/AuthContext';
import { LogOut, User as UserIcon } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);

  return (
    <header className="h-16 bg-white/70 backdrop-blur-md border-b border-gray-200 flex items-center justify-between px-6 z-10 sticky top-0">
      <div className="font-semibold text-gray-700 flex items-center">
        <span className="hidden md:inline">Welcome back, {user?.name?.split(' ')[0] || 'Admin'}!</span>
      </div>
      
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 px-3 py-1.5 bg-white rounded-full border border-gray-200 shadow-sm">
          <div className="bg-gradient-to-tr from-indigo-500 to-purple-500 p-1 rounded-full">
            <UserIcon className="h-4 w-4 text-white" />
          </div>
          <span className="text-sm font-medium text-gray-700 pr-1">{user?.name || 'Admin'}</span>
        </div>
        <button 
          onClick={logout}
          className="p-2 text-gray-500 hover:bg-red-50 hover:text-red-600 rounded-full transition-all group"
          title="Logout"
        >
          <LogOut className="h-5 w-5 group-hover:scale-110 transition-transform" />
        </button>
      </div>
    </header>
  );
};

export default Navbar;
