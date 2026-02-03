import { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { Search, User, X } from "lucide-react"; 

export default function Browse() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get("q") || "";
  
  const [searchTerm, setSearchTerm] = useState(initialQuery);
  const [manhwas, setManhwas] = useState([]);
  const [loading, setLoading] = useState(false);
  
  const API_URL = import.meta.env.VITE_API_URL;

  useEffect(() => {
    setLoading(true);
    const query = searchParams.get("q") || "";
    
    fetch(`${API_URL}/api/moonrin?search=${query}`)
      .then((res) => res.json())
      .then((data) => {
        if(Array.isArray(data)) setManhwas(data);
        else setManhwas([]);
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, [searchParams]);

  const handleSearch = (e) => {
    if (e.key === "Enter") {
       setSearchParams({ q: searchTerm });
    }
  };

  const executeSearch = () => {
    setSearchParams({ q: searchTerm });
  };

  return (
    <div className="min-h-screen pb-20">
      
      <div className="flex flex-col items-center justify-center py-10 md:py-16">
        <h1 className="text-3xl md:text-4xl font-bold dark:text-white text-slate-800 mb-6 text-center">
          Cari Manhwa Favoritmu
        </h1>

        <div className="relative w-full max-w-2xl px-4">
            <input 
                type="text" 
                placeholder="Ketik judul manhwa atau nama uploader..." 
                className="w-full py-4 pl-12 pr-14 text-lg rounded-full shadow-lg border-2 border-transparent focus:border-blue-500 focus:outline-none dark:bg-slate-800 dark:text-white text-slate-800 transition-all"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyDown={handleSearch}
            />
            <div className="absolute left-8 top-1/2 -translate-y-1/2 text-gray-400">
                <Search size={24} />
            </div>
            
            <div className="absolute right-6 top-1/2 -translate-y-1/2 flex gap-2">
                {searchTerm && (
                    <button onClick={() => { setSearchTerm(""); setSearchParams({}); }} className="text-gray-400 hover:text-red-500">
                        <X size={20} />
                    </button>
                )}
                <button 
                    onClick={executeSearch}
                    className="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-full transition shadow-md"
                >
                    <Search size={20} />
                </button>
            </div>
        </div>
      </div>

      <div className="px-4">
        <div className="border-b border-gray-200 dark:border-gray-700 mb-6">
            <span className="inline-block py-2 border-b-2 border-blue-500 font-bold dark:text-white text-slate-800">
                {searchParams.get("q") ? `Hasil untuk "${searchParams.get("q")}"` : "Semua Manhwa"}
            </span>
        </div>

        {loading ? (
            <div className="text-center py-20 animate-pulse text-gray-500">Sedang mencari...</div>
        ) : manhwas.length === 0 ? (
            <div className="text-center py-20 opacity-70">
                <img src="https://cdni.iconscout.com/illustration/premium/thumb/search-result-not-found-2130361-1800925.png" alt="Not Found" className="w-48 mx-auto mb-4 opacity-50 mix-blend-luminosity" />
                <p className="text-lg font-medium text-gray-500">Oops, tidak ada manhwa yang cocok.</p>
            </div>
        ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
                {manhwas.map((item) => (
                <Link to={`/moonrin/${item.id}`} key={item.id} className="group">
                    <div className="bg-white dark:bg-slate-800 rounded-xl overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300 h-full flex flex-col">
                    <div className="relative aspect-[3/4] overflow-hidden">
                        <img
                        src={item.coverImage ? `${API_URL}${item.coverImage}` : "https://placehold.co/300x400"}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                        />
                    </div>
                    <div className="p-4 flex flex-col flex-1 justify-between">
                        <div>
                            <h3 className="font-bold text-slate-800 dark:text-white text-sm line-clamp-2 group-hover:text-blue-500">
                                {item.title}
                            </h3>
                            <div className="flex items-center gap-1 mt-2 text-xs text-gray-500 dark:text-gray-400">
                                <User size={12} />
                                <span>{item.uploader?.username || "Admin"}</span>
                            </div>
                        </div>
                    </div>
                    </div>
                </Link>
                ))}
            </div>
        )}
      </div>

    </div>
  );
}