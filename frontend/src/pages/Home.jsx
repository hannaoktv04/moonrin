import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Home() {
  const [manhwas, setManhwas] = useState([]);
  const API_URL = import.meta.env.VITE_API_URL;

  useEffect(() => {
    fetch(`${API_URL}/api/moonrin`)
      .then(res => res.json())
      .then(data => setManhwas(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <div className="relative w-full h-[300px] md:h-[400px] rounded-3xl overflow-hidden shadow-2xl mb-12 group">
        <img 
          src={manhwas.length > 0 && manhwas[0].coverImage 
            ? `${API_URL}${manhwas[0].coverImage}` 
            : "https://wallpapers.com/images/hd/solo-leveling-sung-jin-woo-blue-glow-sz378619378129.jpg"} 
          alt="Banner" 
          className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
        />
        
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent flex flex-col justify-center px-10">
          <h2 className="text-yellow-400 font-bold text-sm tracking-widest mb-2 uppercase">Recommended</h2>
          <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-6 max-w-lg">
            {manhwas.length > 0 ? manhwas[0].title : "Solo Leveling"}
          </h1>
          <button className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 rounded-full font-bold w-fit transition shadow-[0_0_20px_rgba(59,130,246,0.5)]">
            Read Now
          </button>
        </div>
      </div>

      <div className="flex justify-between items-end mb-6">
        <h3 className="text-xl md:text-2xl font-bold dark:text-white text-slate-800">
          🔥 Update Terbaru
        </h3>
        <a href="#" className="text-sm text-blue-500 hover:underline">View all</a>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {manhwas.map((item) => (
          <Link to={`/moonrin/${item.id}`} key={item.id} className="group">
            <div className="bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 h-full flex flex-col">
              
              <div className="relative aspect-[3/4] overflow-hidden">
                <img
                  src={item.coverImage ? `${API_URL}${item.coverImage}` : "https://placehold.co/300x400"}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                />
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>

              <div className="p-4 flex flex-col flex-1 justify-between">
                <div>
                  <h3 className="font-bold text-slate-800 dark:text-white text-md leading-snug line-clamp-2 group-hover:text-blue-500 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-gray-400 mt-1">
                    {item.genres?.slice(0, 1).map(g => g.genre.name) || "Action"}
                  </p>
                </div>
                
                <div className="mt-4 flex justify-between items-end">
                   <span className="text-[10px] font-bold text-slate-400 bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded">
                     {item.chapters && item.chapters.length > 0 
                       ? `Ch. ${item.chapters[0].number}` 
                       : "New"}
                   </span>
                   <span className="text-[10px] text-slate-400">
                     Latest
                   </span>
                </div>
              </div>

            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}