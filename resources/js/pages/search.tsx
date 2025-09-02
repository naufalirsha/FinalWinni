import React from 'react';
import { PageProps } from '@inertiajs/inertia-react';

interface NewsResult {
  id: number;
  judul: string;
  deskripsi: string;
  kategori: string;
  views: number;
  user: { id: number; name: string };
}

interface Props extends PageProps {
  query: string;
  results: NewsResult[];
}

const Search: React.FC<Props> = ({ query, results }) => {
  return (
    <div className="container mx-auto py-8">
      <h1 className="text-2xl font-bold mb-4">Hasil Pencarian: "{query}"</h1>
      {results.length === 0 ? (
        <p>Tidak ada berita dengan judul tersebut.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {results.map(news => (
            <div key={news.id} className="bg-white rounded shadow p-4">
              <h2 className="text-xl font-semibold mb-2">{news.judul}</h2>
              <p className="text-gray-600 mb-2">{news.deskripsi}</p>
              <div className="text-sm text-gray-500 mb-1">Kategori: {news.kategori}</div>
              <div className="text-sm text-gray-500 mb-1">Publisher: {news.user?.name}</div>
              <div className="text-sm text-gray-500 mb-1">Views: {news.views}</div>
              <a href={`/user-news-detail/${news.id}`} className="text-blue-500 hover:underline">Lihat Detail</a>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Search;
