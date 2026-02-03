import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Moon, Sun, ShieldCheck, User, LogOut, LogIn, UserPlus } from "lucide-react";

export default function Navbar({ isDarkMode, setIsDarkMode }) {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.reload(); 
  };

  return (
    <nav className="flex justify-between items-center px-8 py-5 sticky top-0 z-50 backdrop-blur-md bg-opacity-80 border-b border-white/10 dark:border-slate-800 transition-colors duration-300">
        
      <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-yellow-400 rounded-full shadow-[0_0_10px_rgba(250,204,21,0.6)]"></div>
          <Link to="/" className="text-xl font-bold tracking-wide text-blue-600 dark:text-blue-400">
            Moonrin
          </Link>
      </div>

      <div className="hidden md:flex gap-8 text-sm font-medium text-gray-500 dark:text-gray-400">
        <Link to="/" className="hover:text-blue-500 dark:hover:text-white transition">Home</Link>
        <Link to="/genre" className="hover:text-blue-500 dark:hover:text-white transition">Genre</Link>
        <a href="#" className="hover:text-blue-500 dark:hover:text-white transition">Popular</a>
        <Link to="/browse" className="hover:text-blue-500 dark:hover:text-white transition">Browse</Link> 
      </div>

      <div className="flex items-center gap-4">
        <button 
          onClick={() => setIsDarkMode(!isDarkMode)} 
          className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-slate-700 transition"
        >
          {isDarkMode ? <Sun size={20} className="text-yellow-400" /> : <Moon size={20} className="text-slate-600" />}
        </button>

        <ShieldCheck size={20} className="hidden sm:block text-gray-500 dark:text-gray-400 cursor-pointer hover:text-blue-500" />

        <div className="relative">
          <button 
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            onBlur={() => setTimeout(() => setIsDropdownOpen(false), 200)} 
            className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-slate-700 transition flex items-center gap-2"
          >
            <User size={20} className="text-gray-500 dark:text-gray-400" />
            {user && <span className="text-xs font-bold hidden sm:block dark:text-white">{user.username}</span>}
          </button>

          {isDropdownOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-slate-800 rounded-xl shadow-2xl border border-gray-100 dark:border-slate-700 overflow-hidden z-50 transform origin-top-right transition-all">
              
              {user ? (
                <div className="py-1">
                   <div className="px-4 py-3 border-b border-gray-100 dark:border-slate-700">
                     <p className="text-sm text-gray-900 dark:text-white font-bold truncate">{user.username}</p>
                     <p className="text-xs text-gray-500 truncate">{user.email}</p>
                   </div>
                   <button 
                     onClick={handleLogout}
                     className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 flex items-center gap-2"
                   >
                     <LogOut size={16} /> Logout
                   </button>
                </div>
              ) : (
                <div className="py-1">
                  <Link 
                    to="/login" 
                    className="block px-4 py-3 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-slate-700 flex items-center gap-2"
                  >
                    <LogIn size={16} className="text-blue-500" /> Sign In
                  </Link>
                  <Link 
                    to="/register" 
                    className="block px-4 py-3 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-slate-700 flex items-center gap-2"
                  >
                    <UserPlus size={16} className="text-green-500" /> Sign Up
                  </Link>
                </div>
              )}
            </div>
          )}
        </div>

      </div>
    </nav>
  );
}