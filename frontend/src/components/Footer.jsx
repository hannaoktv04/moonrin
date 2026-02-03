import { Facebook, Twitter, Instagram, Github } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 dark:border-slate-800 mt-20 pt-10 pb-8 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
        
        <div className="flex flex-col items-center md:items-start gap-2 text-center md:text-left">
           <div className="flex items-center gap-2">
              <div className="w-5 h-5 bg-yellow-400 rounded-full shadow-[0_0_10px_rgba(250,204,21,0.6)]"></div>
              <span className="text-xl font-bold text-blue-600 dark:text-blue-400">Moonrin</span>
           </div>
           <p className="text-sm text-gray-500 dark:text-gray-400 max-w-xs">
             Platform baca komik gratis dengan tampilan modern dan update tercepat.
           </p>
        </div>

        <div className="flex flex-wrap justify-center gap-6 text-sm font-medium text-gray-600 dark:text-gray-400">
          <Link to="/" className="hover:text-blue-500 dark:hover:text-white transition">Home</Link>
          <a href="#" className="hover:text-blue-500 dark:hover:text-white transition">Privacy Policy</a>
          <a href="#" className="hover:text-blue-500 dark:hover:text-white transition">Terms of Service</a>
          <a href="#" className="hover:text-blue-500 dark:hover:text-white transition">Contact Us</a>
        </div>

        <div className="flex gap-4 text-gray-500 dark:text-gray-400">
          <a href="#" className="hover:text-blue-600 dark:hover:text-blue-400 transition"><Facebook size={20} /></a>
          <a href="#" className="hover:text-sky-500 dark:hover:text-sky-400 transition"><Twitter size={20} /></a>
          <a href="#" className="hover:text-pink-600 dark:hover:text-pink-400 transition"><Instagram size={20} /></a>
          <a href="#" className="hover:text-gray-900 dark:hover:text-white transition"><Github size={20} /></a>
        </div>

      </div>

      <div className="text-center text-xs text-gray-400 dark:text-gray-600 mt-10 border-t border-gray-100 dark:border-slate-800 pt-6">
        &copy; {new Date().getFullYear()} Moonrin Baca Project. Dibuat dengan ☕ dan React.
      </div>
    </footer>
  );
}