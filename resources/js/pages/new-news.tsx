import AppLayout from '@/layouts/app-layout';
import { Head } from '@inertiajs/react';
import React, { useState, useRef, useEffect } from 'react';

const NewNews: React.FC = () => {
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const categories = [
        { value: 'politik', label: 'Politics' },
        { value: 'bisnis', label: 'Business' },
        { value: 'olahraga', label: 'Sports' },
    ];

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setDropdownOpen(false);
            }
        }
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const [judul, setJudul] = useState("");
    const [tanggal, setTanggal] = useState("");
    const [isi, setIsi] = useState("");
    const [gambar, setGambar] = useState<File | null>(null);
    const [preview, setPreview] = useState<string | null>(null);
    const handleGambarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setGambar(e.target.files[0]);
            setPreview(URL.createObjectURL(e.target.files[0]));
        }
    };

    const handleSaveNews = async () => {
        if (!judul || !tanggal || !isi || !selectedCategory) {
            alert('Semua field harus diisi!');
            return;
        }
        try {
            const formData = new FormData();
            formData.append('judul', judul);
            formData.append('tanggal', tanggal);
            formData.append('isi', isi);
            formData.append('kategori', selectedCategory);
            if (gambar) formData.append('gambar', gambar);
            const response = await fetch('/news', {
                method: 'POST',
                headers: {
                    'X-Requested-With': 'XMLHttpRequest',
                    'X-CSRF-TOKEN': (document.querySelector('meta[name="csrf-token"]') as HTMLMetaElement)?.content || ''
                },
                body: formData
            });
            if (response.ok) {
                window.location.href = '/user';
            } else {
                const errorData = await response.json();
                alert('Gagal upload berita: ' + (errorData.message || JSON.stringify(errorData)));
            }
        } catch (error) {
            alert('Terjadi kesalahan: ' + error);
        }
    };

    return (
        <AppLayout>
            <Head title="New News" />
            <div className="max-w-4xl mx-auto py-8 px-4">
                <div className="flex flex-col items-center">
                    <div className="w-full flex justify-start items-center mb-6">
                        <div className="relative" ref={dropdownRef}>
                            <button
                                type="button"
                                className="border border-black rounded-full px-4 py-1 pr-8 text-gray-700 bg-white focus:outline-none text-base flex items-center justify-between gap-x-4 min-w-[120px] transition-all duration-200"
                                onClick={() => setDropdownOpen((open) => !open)}
                            >
                                <span>{selectedCategory ? categories.find(c => c.value === selectedCategory)?.label : 'Category'}</span>
                                <span className="text-black">
                                    <svg width="18" height="18" fill="none" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                                </span>
                            </button>
                            <div
                                className={`absolute left-0 w-full bg-white border border-black rounded-2xl transition-all duration-200 overflow-hidden z-10 mt-2 ${dropdownOpen ? 'max-h-60 opacity-100' : 'max-h-0 opacity-0 pointer-events-none'}`}
                                style={{ top: '100%' }}
                            >
                                {categories.map((cat) => (
                                    <div
                                        key={cat.value}
                                        className="px-4 py-2 hover:bg-blue-50 cursor-pointer text-gray-700 text-base"
                                        onClick={() => {
                                            setSelectedCategory(cat.value);
                                            setDropdownOpen(false);
                                        }}
                                    >
                                        {cat.label}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                    <input
                        type="text"
                        placeholder="News Headline"
                        value={judul}
                        onChange={e => setJudul(e.target.value)}
                        className="text-3xl font-bold text-neutral-800 mb-2 text-center w-full border rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />
                    <input
                        type="date"
                        value={tanggal}
                        onChange={e => setTanggal(e.target.value)}
                        className="text-sm text-neutral-600 mb-2 text-center w-full border rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />
                    <div className="w-full h-72 bg-neutral-900 rounded-lg mb-4 flex items-center justify-center relative">
                        {preview ? (
                            <img src={preview} alt="Preview" className="object-cover w-full h-full rounded-lg" />
                        ) : (
                            <span className="text-white text-lg">Image Preview</span>
                        )}
                        <input
                            type="file"
                            accept="image/*"
                            onChange={handleGambarChange}
                            className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white rounded px-2 py-1 text-sm cursor-pointer text-black"
                        />
                    </div>
                    <textarea
                        placeholder="Content"
                        value={isi}
                        onChange={e => setIsi(e.target.value)}
                        className="w-full text-neutral-700 text-base mb-4 text-justify border rounded px-4 py-2 h-40 resize-none focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />
                </div>
                <div className="w-full flex justify-end mt-8">
                    <button
                        type="button"
                        className="bg-neutral-900 text-white py-2 px-6 rounded font-semibold hover:bg-neutral-600 transition shadow-lg"
                        onClick={handleSaveNews}
                    >
                        Save
                    </button>
                </div>

            </div>
        </AppLayout>
    );
}

export default NewNews;
