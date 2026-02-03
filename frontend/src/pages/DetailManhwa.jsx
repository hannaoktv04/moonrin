import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

export default function DetailManhwa() {
  const { id } = useParams();
  const [manhwa, setManhwa] = useState(null);
  const API_URL = import.meta.env.VITE_API_URL;

  useEffect(() => {
    fetch(`${API_URL}/api/moonrin/${id}`)
      .then((res) => res.json())
      .then((data) => setManhwa(data));
  }, [id]);

  if (!manhwa) return <div className="text-white text-center mt-10">Loading...</div>;

  return (
    <div className="max-w-4xl mx-auto p-6 text-white">
      <div className="flex flex-col md:flex-row gap-8 bg-slate-800 p-6 rounded-xl shadow-2xl">
        <img
          src={manhwa.coverImage ? `${API_URL}${manhwa.coverImage}` : "https://placehold.co/300x400"}
          alt={manhwa.title}
          className="w-48 rounded-lg shadow-lg mx-auto md:mx-0"
        />
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-yellow-400 mb-2">{manhwa.title}</h1>
          <div className="flex gap-2 mb-4">
            {manhwa.genres?.map((g) => (
              <span key={g.id} className="bg-slate-700 px-2 py-1 rounded text-xs text-gray-300">
                {g.genre.name}
              </span>
            ))}
          </div>
          <p className="text-gray-300 mb-4 text-sm leading-relaxed">{manhwa.description}</p>
          <div className="text-sm text-gray-400">
            <p>Author: {manhwa.uploader?.username}</p>
            <p>Status: {manhwa.status}</p>
          </div>
        </div>
      </div>

      <div className="mt-8">
        <h3 className="text-xl font-bold mb-4 border-l-4 border-yellow-400 pl-3">Daftar Chapter</h3>
        <div className="space-y-2">
          {!manhwa.chapters || manhwa.chapters.length === 0 ? (
            <p className="text-gray-500 italic">Belum ada chapter.</p>
          ) : (
            manhwa.chapters.map((chapter) => (
              <Link 
                key={chapter.id} 
                to={`/read/${chapter.id}`}
                className="block bg-slate-800 p-4 rounded hover:bg-slate-700 transition flex justify-between items-center"
              >
                <span className="font-semibold">Chapter {chapter.number}</span>
                <span className="text-xs text-gray-400">{new Date(chapter.createdAt).toLocaleDateString()}</span>
              </Link>
            ))
          )}
        </div>
      </div>
    </div>
  );
}