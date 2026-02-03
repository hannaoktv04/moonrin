import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

// PERHATIKAN: Harus ada kata 'export default' di sini
export default function ReadChapter() {
  const { id } = useParams();
  const [chapter, setChapter] = useState(null);
  const API_URL = import.meta.env.VITE_API_URL;

  useEffect(() => {
    fetch(`${API_URL}/api/chapters/${id}`)
      .then((res) => res.json())
      .then((data) => setChapter(data))
      .catch(err => console.error(err));
  }, [id]);

  if (!chapter) return <div className="text-white text-center mt-20 pt-20">Loading gambar...</div>;

  return (
    <div className="min-h-screen bg-black text-white pb-20">
      <div className="px-6 py-4 bg-slate-900 flex justify-between items-center sticky top-0 z-50 shadow-md border-b border-slate-700">
        <Link to={`/moonrin/${chapter.manhwaId}`} className="text-yellow-400 font-bold hover:underline flex items-center gap-2">
           &larr; Kembali
        </Link>
        <h1 className="text-sm md:text-lg font-bold truncate px-4">
           {chapter.title || `Chapter ${chapter.number}`}
        </h1>
        <div className="w-10"></div> {/* Spacer */}
      </div>

      {/* Area Baca Gambar */}
      <div className="max-w-3xl mx-auto bg-gray-900 shadow-2xl min-h-screen">
        {chapter.pages && chapter.pages.map((page) => (
          <img
            key={page.id}
            src={`${API_URL}${page.imageUrl}`}
            alt={`Page ${page.order}`}
            className="w-full h-auto block"
            loading="lazy"
          />
        ))}
      </div>

      <div className="p-8 text-center bg-slate-900 mt-4">
        <p className="mb-4 text-gray-400">Kamu baru saja membaca Chapter {chapter.number}</p>
        <Link to={`/moonrin/${chapter.manhwaId}`} className="bg-blue-600 px-6 py-2 rounded-full font-bold hover:bg-blue-700 transition">
          Daftar Chapter Lainnya
        </Link>
      </div>
    </div>
  );
}