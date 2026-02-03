import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Filter } from "lucide-react";

export default function GenrePage() {
  const [allGenres, setAllGenres] = useState([]); 
  const [selectedGenres, setSelectedGenres] = useState([]); 
  const [manhwas, setManhwas] = useState([]); 
  const [loading, setLoading] = useState(true);

  const API_URL = import.meta.env.VITE_API_URL;

  useEffect(() => {
    fetch(`${API_URL}/api/genres`)
      .then((res) => res.json())
      .then((data) => setAllGenres(data))
      .catch((err) => console.error("Gagal ambil genre:", err));
  }, []);

  useEffect(() => {
    setLoading(true);
    const query = selectedGenres.length > 0 ? `?genres=${selectedGenres.join(",")}` : "";
    
    fetch(`${API_URL}/api/moonrin${query}`)
      .then((res) => res.json())
      .then((data) => {
          if(Array.isArray(data)) setManhwas(data);
          else setManhwas([]);
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, [selectedGenres]);

  const toggleGenre = (id) => {
    if (selectedGenres.includes(id)) {
      setSelectedGenres(selectedGenres.filter((gId) => gId !== id));
    } else {
      setSelectedGenres([...selectedGenres, id]);
    }
  };

  return (
    <div className="min-h-screen">
      
      <div className="mb-8">
        <h1 className="text-3xl font-bold dark:text-white text-slate-800 mb-6 flex items-center gap-2">
          <Filter className="text-blue-500" /> Filter Genre
        </h1>
        
        <div className="flex flex-wrap gap-3 bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700">
          {allGenres.map((genre) => {
            const isSelected = selectedGenres.includes(genre.id);
            return (
              <button
                key={genre.id}
                onClick={() => toggleGenre(genre.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 border 
                  ${isSelected 
                    ? "bg-blue-600 text-white border-blue-600 shadow-lg shadow-blue-500/30 scale-105" 
                    : "bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 border-transparent hover:bg-slate-200 dark:hover:bg-slate-600"
                  }`}
              >
                {genre.name}
              </button>
            );
          })}
        </div>
        
        <div className="mt-4 text-sm text-gray-500 dark:text-gray-400">
            Menampilkan <b>{manhwas.length}</b> Manhwa 
            {selectedGenres.length > 0 ? " dengan genre terpilih." : " (Semua Genre)."}
        </div>
      </div>

      {loading ? (
        <div className="text-center py-20 text-gray-500">Memuat manhwa...</div>
      ) : manhwas.length === 0 ? (
        <div className="text-center py-20 bg-slate-100 dark:bg-slate-800 rounded-xl">
            <p className="text-xl font-bold text-gray-400">Tidak ada manhwa dengan genre ini 😔</p>
            <button 
                onClick={() => setSelectedGenres([])} 
                className="mt-4 text-blue-500 hover:underline"
            >
                Reset Filter
            </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {manhwas.map((item) => (
            <Link to={`/moonrin/${item.id}`} key={item.id} className="group">
                <div className="bg-white dark:bg-slate-800 rounded-xl overflow-hidden shadow-lg hover:-translate-y-2 transition-all duration-300 h-full flex flex-col">
                <div className="relative aspect-[3/4] overflow-hidden">
                    <img
                    src={item.coverImage ? `${API_URL}${item.coverImage}` : "https://placehold.co/300x400"}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                    />
                     <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-sm text-white text-[10px] font-bold px-2 py-1 rounded">
                        {item.status}
                    </div>
                </div>
                <div className="p-4">
                    <h3 className="font-bold text-slate-800 dark:text-white text-sm line-clamp-1 group-hover:text-blue-500">
                        {item.title}
                    </h3>
                    <div className="flex flex-wrap gap-1 mt-2">
                        {item.genres?.slice(0, 2).map((g) => (
                            <span key={g.genre.id} className="text-[10px] bg-blue-50 dark:bg-slate-700 text-blue-600 dark:text-blue-300 px-1.5 py-0.5 rounded">
                                {g.genre.name}
                            </span>
                        ))}
                    </div>
                </div>
                </div>
            </Link>
            ))}
        </div>
      )}
    </div>
  );
}