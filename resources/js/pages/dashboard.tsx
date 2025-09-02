export function getCategoryLabel(kategori: string) {
  switch (kategori) {
    case 'politik': return 'Politics';
    case 'bisnis': return 'Business';
    case 'olahraga': return 'Sports';
    case 'teknologi': return 'Technology';
    default: return kategori;
  }
}
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
  { title: 'Dashboard', href: '/dashboard' },
];

type NewsItem = {
  id: number;
  judul: string;
  kategori: string;
  tanggal: string;
  isi: string;
  gambar?: string;
  is_published?: boolean;
  views?: number;
  user?: {
    name: string;
    id: number;
  };
};

type DashboardProps = {
  news: NewsItem[];
};

export default function Dashboard({ news = [] }: DashboardProps) {
  return (
    <AppLayout>
      <Head title="Dashboard" />
      {/* Bagian atas: grid dua kolom */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 px-20 py-4 bg-white">
        <div className="md:col-span-2">
          {/* Berita dengan views terbanyak */}
          {news.length > 0 ? (() => {
            const mostViewed = [...news].sort((a, b) => (b.views ?? 0) - (a.views ?? 0))[0];
            return (
              <div className="w-full rounded-lg overflow-hidden relative h-96 flex flex-col justify-end cursor-pointer" onClick={() => window.location.href = `/user-news-detail/${mostViewed.id}`}
                style={{backgroundColor: '#222'}}>
                {mostViewed.gambar ? (
                  <img
                    src={mostViewed.gambar.startsWith('http') ? mostViewed.gambar : `/storage/${mostViewed.gambar}`}
                    alt={mostViewed.judul}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                ) : (
                  <div className="absolute inset-0 w-full h-full bg-neutral-800"></div>
                )}
                <div className="relative z-10 p-8 text-white">
                  <h2 className="text-2xl font-bold mb-2">{mostViewed.judul}</h2>
                  <p className="text-base">{mostViewed.isi.length > 120 ? mostViewed.isi.slice(0, 120) + '...' : mostViewed.isi}</p>
                </div>
              </div>
            );
          })() : (
            <div className="bg-neutral-800 rounded-lg p-8 text-white flex flex-col justify-end h-64">
              <h2 className="text-2xl font-bold mb-2">Belum ada berita</h2>
            </div>
          )}
        </div>
        <div className="md:col-span-1 flex flex-col gap-2 items-start w-full max-w-md">
          <h3 className="text-md font-semibold mb-1 text-neutral-800">Want to post your news?</h3>
          <div className="bg-neutral-200 rounded-lg p-2 flex items-center justify-center w-full">
            <div
              className="bg-white rounded-xl overflow-hidden cursor-pointer transition w-full min-w-[14rem]"
              onClick={() => window.location.href = '/new-news'}
            >
              <div className="bg-neutral-900 h-20 rounded-t-xl"></div>
              <div className="p-3">
                <p className="text-base text-neutral-700 mb-1">Category</p>
                <p className="font-bold text-md mb-1 text-neutral-900">Title</p>
                <p className="text-sm text-neutral-500">Description</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Bagian bawah: Latest News */}
    <div className="mt-8 px-20">
        <h3 className="text-lg font-semibold mb-4 text-neutral-800">Latest News</h3>
        <div className="bg-neutral-200 rounded-lg p-6 w-full">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {news.length === 0 && (
              <div className="col-span-full text-center text-neutral-500">Belum ada berita publik.</div>
            )}
            {news.slice(0, 4).map((item) => (
              <div key={item.id} className="bg-white rounded-lg overflow-hidden cursor-pointer hover:ring-2 hover:ring-blue-400 transition w-80 min-w-[18rem]"
                onClick={() => window.location.href = `/user-news-detail/${item.id}`}
              >
                {item.gambar ? (
                  <img
                    src={item.gambar.startsWith('http') ? item.gambar : `/storage/${item.gambar}`}
                    alt={item.judul}
                    className="h-28 w-full object-cover rounded-t-lg"
                  />
                ) : (
                  <div className="bg-neutral-800 h-28 rounded-t-lg"></div>
                )}
                <div className="p-4">
                  <p className="text-xs text-neutral-600">{getCategoryLabel(item.kategori)}</p>
                  <p className="text-sm font-semibold text-neutral-800">{item.judul}</p>
                  <p className="text-xs text-neutral-500 truncate">{item.isi}</p>
                  <p className="text-xs text-blue-700 mt-2">Publisher: {item.user?.name ?? 'Unknown'}</p>
                  <p className="text-xs text-green-700 mt-1">Views: {item.views ?? 0}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}