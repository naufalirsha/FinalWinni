import AppLayout from '@/layouts/app-layout';
import { Head } from '@inertiajs/react';
import React, { useEffect, useState } from 'react';

function getCategoryLabel(kategori: string) {
  switch (kategori) {
    case 'politik': return 'Politics';
    case 'bisnis': return 'Business';
    case 'olahraga': return 'Sports';
    case 'teknologi': return 'Technology';
    default: return kategori;
  }
}

type NewsDetailProps = {
  news: {
    id: number;
    judul: string;
    kategori: string;
    tanggal: string;
    isi: string;
    gambar?: string | null;
    is_published?: boolean;
    user_id?: number;
    user?: {
      id: number;
      name: string;
    };
    views?: number;
  };
  auth?: {
    id: number;
  };
};

const UserNewsDetail: React.FC<NewsDetailProps> = ({ news, auth }) => {
  const [comments, setComments] = useState<{id:number;user:{id:number;name:string};content:string;}[]>([]);
  const [loadingComments, setLoadingComments] = useState(true);
  const [isPublished, setIsPublished] = useState(news?.is_published);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!news) return;
    async function fetchComments() {
      setLoadingComments(true);
      try {
        const res = await fetch(`/comments/${news.id}`);
        const data = await res.json();
        setComments(data.comments || []);
      } catch {
        setComments([]);
      }
      setLoadingComments(false);
    }
    fetchComments();
  }, [news?.id]);

  const handlePublish = async () => {
    setLoading(true);
    try {
      const response = await fetch(`/news/${news.id}/publish`, {
        method: 'POST',
        headers: {
          'X-Requested-With': 'XMLHttpRequest',
          'X-CSRF-TOKEN': (document.querySelector('meta[name="csrf-token"]') as HTMLMetaElement)?.content || ''
        },
      });
      if (response.ok) {
        setIsPublished(true);
        alert('Berita berhasil di-upload!');
      } else {
        alert('Gagal upload berita');
      }
    } catch (e) {
      alert('Terjadi kesalahan');
    }
    setLoading(false);
  };

  if (!news) {
    return (
      <AppLayout>
        <Head title="Detail Berita" />
        <div className="max-w-2xl mx-auto py-12 px-4 text-center text-neutral-500">Berita tidak ditemukan.</div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <Head title={news.judul || 'Detail Berita'} />
      <div className="min-h-screen bg-white px-6 py-6">
        <div className="text-sm text-neutral-500 mb-4">{getCategoryLabel(news.kategori)}</div>
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl font-bold text-center mb-1 text-neutral-900">
            {news.judul}
          </h1>
          <div className="flex items-center justify-between mb-2 w-full max-w-2xl mx-auto">
            <div className="flex-1" />
            {news.tanggal && (
              <div className="text-center text-sm text-neutral-600 font-semibold">{news.tanggal}</div>
            )}
            <div className="flex-1 text-right">
              {news.user && news.user.name && (
                <span className="text-sm text-neutral-600">{news.user.name}</span>
              )}
            </div>
          </div>
          <div className="flex items-center justify-center gap-6 mb-2">
            <span className="text-xs text-neutral-500">Views: {news.views ?? 0}</span>
          </div>
          {auth && news.user_id === auth.id && (
            <div className="flex justify-center gap-4 mb-4">
              {!isPublished && (
                <button
                  className="bg-green-600 text-white px-6 py-2 rounded font-semibold hover:bg-green-700 transition"
                  onClick={handlePublish}
                  disabled={loading}
                >
                  {loading ? 'Uploading...' : 'Upload'}
                </button>
              )}
              <button
                className="bg-red-600 text-white px-6 py-2 rounded font-semibold hover:bg-red-700 transition"
                onClick={async () => {
                  if (confirm('Yakin ingin menghapus berita ini?')) {
                    try {
                      const response = await fetch(`/news/${news.id}`, {
                        method: 'DELETE',
                        headers: {
                          'X-Requested-With': 'XMLHttpRequest',
                          'X-CSRF-TOKEN': (document.querySelector('meta[name="csrf-token"]') as HTMLMetaElement)?.content || ''
                        },
                      });
                      if (response.ok) {
                        alert('Berita berhasil dihapus');
                        window.location.href = '/user';
                      } else {
                        alert('Gagal menghapus berita');
                      }
                    } catch (e) {
                      alert('Terjadi kesalahan saat menghapus');
                    }
                  }
                }}
              >
                Delete
              </button>
            </div>
          )}
          <div className="flex flex-col items-center justify-center">
            {news.gambar ? (
              <img
                src={news.gambar.startsWith('http') ? news.gambar : `/storage/${news.gambar}`}
                alt={news.judul}
                className="w-full md:w-[800px] h-96 object-cover rounded mb-6 border-2 border-black-500 mx-auto"
              />
            ) : (
              <div className="w-full md:w-[800px] h-96 bg-neutral-900 rounded mb-6 border-2 border-black-500 mx-auto" />
            )}
            <div className="text-neutral-700 leading-relaxed text-justify text-base whitespace-pre-line max-w-3xl mx-auto">
              {news.isi}
            </div>
          </div>
        </div>
      </div>
      {/* Komentar Section */}
      <div className="max-w-3xl mx-auto mt-12 mb-8 p-6 bg-neutral-100 rounded-xl shadow">
        <h2 className="text-xl font-bold mb-4 text-neutral-800">Comments</h2>
        {/* Form Komentar */}
        <form className="flex flex-col gap-4" onSubmit={async (e) => {
          e.preventDefault();
          const form = e.target as HTMLFormElement;
          const komentar = (form.komentar as HTMLInputElement).value;
          if (!komentar.trim()) return alert('Komentar tidak boleh kosong!');
          try {
            const res = await fetch('/comments', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                'X-Requested-With': 'XMLHttpRequest',
                'X-CSRF-TOKEN': (document.querySelector('meta[name="csrf-token"]') as HTMLMetaElement)?.content || ''
              },
              body: JSON.stringify({ news_id: news.id, content: komentar })
            });
            if (res.ok) {
              form.reset();
              // Refresh komentar
              const data = await res.json();
              setComments(prev => [data.comment, ...prev]);
            } else {
              alert('Gagal upload komentar');
            }
          } catch {
            alert('Terjadi kesalahan');
          }
        }}>
          <textarea name="komentar" rows={3} className="border rounded px-3 py-2 w-full text-black" placeholder="Tulis komentar..." required />
          <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded font-semibold hover:bg-blue-700 transition">Upload Comment</button>
        </form>
        {/* List Komentar dinamis */}
        <div className="mt-6">
          {loadingComments ? (
            <div className="text-center text-neutral-500">Loading Comment...</div>
          ) : comments.length === 0 ? (
            <div className="text-center text-neutral-500">There are no comments yet.</div>
          ) : (
            comments.map((c) => (
              <div key={c.id} className="mb-4 p-3 bg-white rounded shadow flex items-center justify-between">
                <div>
                  <div className="font-semibold text-neutral-900">{c.user?.name ?? '-'}</div>
                  <div className="text-neutral-700">{c.content}</div>
                </div>
                {auth && c.user && c.user.id === auth.id && (
                  <button
                    className="ml-4 bg-red-500 text-white px-3 py-1 rounded hover:bg-red-700 transition"
                    onClick={async () => {
                      if (confirm('Are you sure you want to delete this comment?')) {
                        try {
                          const res = await fetch(`/comments/${c.id}`, {
                            method: 'DELETE',
                            headers: {
                              'X-Requested-With': 'XMLHttpRequest',
                              'X-CSRF-TOKEN': (document.querySelector('meta[name="csrf-token"]') as HTMLMetaElement)?.content || ''
                            },
                          });
                          if (res.ok) {
                            setComments(prev => prev.filter(com => com.id !== c.id));
                          } else {
                            alert('Failed to delete comment');
                          }
                        } catch {
                          alert('An error occurred while deleting the comment');
                        }
                      }
                    }}
                  >
                    Delete Comments
                  </button>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </AppLayout>
  );
};

export default UserNewsDetail;
