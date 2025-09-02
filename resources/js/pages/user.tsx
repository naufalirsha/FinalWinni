function getCategoryLabel(kategori: string) {
  switch (kategori) {
    case 'politik': return 'Politics';
    case 'bisnis': return 'Business';
    case 'olahraga': return 'Sports';
    case 'teknologi': return 'Technology';
    default: return kategori;
  }
}
import AppLayout from '@/layouts/app-layout';
import { Head } from '@inertiajs/react';
import React, { useState, useEffect } from "react";

type NewsItem = {
    id: number;
    judul: string;
    kategori: string;
    tanggal: string;
    isi: string;
    gambar?: string;
    is_published?: boolean;
    views?: number;
};

type UserProps = {
    user: {
        name: string;
        bio: string;
        location: string;
        followers: number;
        news_count: number;
        email: string;
        profile_photo: string;
    };
    news: NewsItem[];
};

type FormState = {
    name: string;
    bio: string;
    location: string;
    followers: number;
    news_count: number;
    email: string;
    profile_photo: string | File;
};

const User: React.FC<UserProps> = ({ user, news }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [form, setForm] = useState<FormState>({ ...user, profile_photo: '' });
    const [photoPreview, setPhotoPreview] = useState<string | null>(user.profile_photo || null);
    const fileInputRef = React.useRef<HTMLInputElement>(null);
    // Hitung total views dari semua berita user
    const totalViews = news.reduce((sum, item) => sum + (item.is_published ? (item.views ?? 0) : 0), 0);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setForm({ ...form, profile_photo: file });
            setPhotoPreview(URL.createObjectURL(file));
        }
    };

    const handleSave = async () => {
        try {
            const formData = new FormData();
            formData.append('_method', 'PUT');
            formData.append('name', form.name);
            formData.append('bio', form.bio || '');
            formData.append('location', form.location || '');
            formData.append('email', form.email);
            if (form.profile_photo && typeof form.profile_photo !== 'string') {
                formData.append('profile_photo', form.profile_photo);
            }
            const response = await fetch('/user/profile', {
                method: 'POST',
                headers: {
                    'X-Requested-With': 'XMLHttpRequest',
                    'X-CSRF-TOKEN': (document.querySelector('meta[name="csrf-token"]') as HTMLMetaElement)?.content || ''
                },
                body: formData
            });
            if (response.ok) {
                const data = await response.json();
                setForm({ ...data.user, profile_photo: '' });
                setPhotoPreview(data.user.profile_photo || null);
                setIsEditing(false);
                alert('Profil berhasil diperbarui!');
            } else {
                const errorData = await response.json();
                alert('Gagal memperbarui profil: ' + (errorData.message || JSON.stringify(errorData)));
            }
        } catch (error) {
            alert('Terjadi kesalahan: ' + error);
        }
    };

    return (
        <AppLayout>
            <Head title="User Profile" />
            <div className="max-w-7xl mx-auto py-8 px-4 flex flex-col md:flex-row gap-8">
                <div className="w-full md:w-72 md:max-w-xs flex flex-col items-center md:items-start">
                    <img
                        src={photoPreview || "/blank.png"}
                        alt="User Profile"
                        className="w-56 h-56 object-cover rounded mb-4 cursor-pointer border-2 border-neutral-300 hover:border-blue-500 transition"
                        onClick={() => {
                            if (isEditing && fileInputRef.current) fileInputRef.current.click();
                        }}
                    />
                    {isEditing ? (
                        <>
                            <input
                                type="file"
                                accept="image/*"
                                className="mb-2 hidden"
                                ref={fileInputRef}
                                onChange={handlePhotoChange}
                            />
                            <input
                                type="text"
                                name="name"
                                value={form.name}
                                onChange={handleChange}
                                className="text-2xl font-semibold text-neutral-800 mb-2 w-full border rounded px-2 py-1"
                            />
                            <textarea
                                name="bio"
                                value={form.bio}
                                onChange={handleChange}
                                className="text-neutral-700 mb-2 w-full border rounded px-2 py-1"
                            />
                            <input
                                type="text"
                                name="location"
                                value={form.location}
                                onChange={handleChange}
                                className="text-neutral-700 mb-1 w-full border rounded px-2 py-1"
                            />
                            <input
                                type="email"
                                name="email"
                                value={form.email}
                                onChange={handleChange}
                                className="text-neutral-700 mb-4 w-full border rounded px-2 py-1"
                            />
                        </>
                    ) : (
                        <>
                            <div className="text-2xl font-semibold text-neutral-800 mb-2">
                                {form.name}
                            </div>
                            <div className="text-neutral-700 mb-2">
                                {form.bio}
                            </div>
                            <div className="text-neutral-700 mb-2">
                                <span className="font-semibold">Views: {totalViews}</span> · <span className="font-semibold">News: {news ? news.filter(n => n.is_published).length : 0}</span>
                            </div>
                            <div className="text-neutral-700 mb-1">
                                <span className="font-semibold">Location:</span> {form.location}
                            </div>
                            <div className="text-neutral-700 mb-4">
                                <span className="font-semibold">Email:</span> {form.email}
                            </div>
                        </>
                    )}
                    {isEditing ? (
                        <button
                            className="w-full bg-green-600 text-white py-2 rounded font-semibold hover:bg-neutral-600 transition"
                            onClick={handleSave}
                        >
                            Simpan
                        </button>
                    ) : (
                        <button
                            className="w-full bg-neutral-900 text-white py-2 rounded font-semibold hover:bg-neutral-600 transition"
                            onClick={() => setIsEditing(true)}
                        >
                            Edit User Profile
                        </button>
                    )}
                    <button
                        className="w-full bg-neutral-900 text-white py-2 rounded font-semibold hover:bg-neutral-600 transition mt-2"
                        onClick={() => window.location.href = '/new-news'}
                    >
                        Add News
                    </button>
                </div>
                <div className="flex-1">
                    <h2 className="text-3xl font-bold text-center mb-6 text-neutral-800">Your News</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 bg-neutral-200 p-6 rounded-2xl">
                        {news.length === 0 && (
                            <div className="col-span-full text-center text-neutral-500">No News.</div>
                        )}
                        {news.map((item, idx) => (
                  <div key={item.id} className={`bg-white rounded-xl shadow p-0 overflow-hidden flex flex-col cursor-pointer hover:ring-2 hover:ring-blue-400 transition border-2 ${item.is_published ? 'border-green-500' : 'border-transparent'}`}
                      onClick={() => window.location.href = `/user-news-detail/${item.id}`}
                  >
                      {item.gambar ? (
                          <img
                              src={item.gambar.startsWith('http') ? item.gambar : `/storage/${item.gambar}`}
                              alt={item.judul}
                              className="h-32 w-full object-cover rounded-t-xl"
                          />
                      ) : (
                          <div className="bg-neutral-800 h-32 rounded-t-xl"></div>
                      )}
                      <div className="p-4">
                          <div className="text-xs font-semibold text-neutral-500 mb-1">{getCategoryLabel(item.kategori)}</div>
                          <div className="font-semibold text-base mb-1 truncate text-black">{item.judul}</div>
                          <div className="text-xs text-neutral-500 truncate">{item.isi}</div>
                          {item.is_published && (
                              <div className="text-xs text-blue-600 mt-2">Views: {item.views ?? 0}</div>
                          )}
                      </div>
                  </div>
                ))}
                    </div>
                </div>
            </div>
        </AppLayout>
    );
};

export default User;