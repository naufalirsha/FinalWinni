import AppLayout from '@/layouts/app-layout';
import { Head } from '@inertiajs/react';
import { usePage } from '@inertiajs/react';

export default function Business() {
    const { businessNews = [] } = usePage().props as { businessNews: any[] };
    if (!businessNews || businessNews.length === 0) {
        return (
            <AppLayout>
                <Head title="Business" />
                <div className="min-h-screen bg-white px-6 py-6">
                    <div className="text-sm text-neutral-500 mb-4">Business</div>
                    <div className="max-w-6xl mx-auto text-center text-neutral-500">Belum ada berita business.</div>
                </div>
            </AppLayout>
        );
    }
    const sorted = [...businessNews].sort((a, b) => (b.views ?? 0) - (a.views ?? 0));
    const mainNews = sorted[0];
    const otherNews = sorted.slice(1);
    return (
        <AppLayout>
            <Head title="Business" />
            <div className="min-h-screen bg-white px-6 py-6">
                <div className="text-sm text-neutral-500 mb-4">Business</div>
                <div className="max-w-6xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
                        {/* Main berita business */}
                        <div className="md:col-span-2 flex flex-col items-center">
                            <div className="w-full flex flex-col items-center mb-2">
                                <h1 className="text-3xl font-bold text-center text-neutral-900">{mainNews.judul}</h1>
                                <div className="text-center text-neutral-500 text-sm">{mainNews.tanggal}</div>
                            </div>
                            <div className="w-full h-96 rounded-xl mb-4 overflow-hidden relative cursor-pointer border" onClick={() => window.location.href = `/user-news-detail/${mainNews.id}`}
                                style={{backgroundColor: '#222'}}>
                                {mainNews.gambar ? (
                                    <img
                                        src={mainNews.gambar.startsWith('http') ? mainNews.gambar : `/storage/${mainNews.gambar}`}
                                        alt={mainNews.judul}
                                        className="absolute inset-0 w-full h-full object-cover"
                                    />
                                ) : (
                                    <div className="absolute inset-0 w-full h-full bg-neutral-800"></div>
                                )}
                            </div>
                                <div className="w-full mt-4 text-neutral-700 leading-relaxed text-justify text-base whitespace-pre-line">
                                    {mainNews.isi}
                                </div>
                        </div>
                        {/* Sidebar: berita business lain */}
                        <div className="space-y-4 self-start">
                            <div className="bg-neutral-200 rounded-xl flex flex-col gap-4 p-4">
                                {otherNews.length === 0 && (
                                    <div className="text-center text-neutral-500">Tidak ada berita business lain.</div>
                                )}
                                {otherNews.map((item) => (
                                    <div key={item.id} className="bg-white rounded-xl shadow flex flex-col overflow-hidden cursor-pointer" onClick={() => window.location.href = `/user-news-detail/${item.id}`}> 
                                        {item.gambar ? (
                                            <img
                                                src={item.gambar.startsWith('http') ? item.gambar : `/storage/${item.gambar}`}
                                                alt={item.judul}
                                                className="h-20 w-full object-cover rounded-t-xl"
                                            />
                                        ) : (
                                            <div className="h-20 bg-neutral-900 rounded-t-xl w-full" />
                                        )}
                                        <div className="bg-white rounded-b-xl p-4 w-full">
                                            <div className="text-xs text-neutral-500 mb-1">{item.kategori.charAt(0).toUpperCase() + item.kategori.slice(1)}</div>
                                            <div className="text-sm text-neutral-900 font-bold mb-1">{item.judul}</div>
                                            <div className="text-xs text-neutral-700 mb-1 truncate">{item.isi}</div>
                                            <div className="text-xs text-neutral-700 mb-1">Publisher: {item.user?.name ?? '-'}</div>
                                            <div className="text-xs text-green-700 mb-1">Views: {item.views ?? 0}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}