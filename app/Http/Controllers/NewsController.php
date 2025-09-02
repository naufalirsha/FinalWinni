<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\News;

class NewsController extends Controller
{
    public function destroy($id)
    {
        $news = News::where('id', $id)->where('user_id', auth()->id())->first();
        if (!$news) {
            return response()->json(['error' => 'Berita tidak ditemukan atau bukan milik Anda'], 404);
        }
        // Hapus file gambar jika ada
        if ($news->gambar) {
            \Storage::disk('public')->delete($news->gambar);
        }
        $news->delete();
        return response()->json(['success' => true]);
    }
    public function store(Request $request)
    {
        $validated = $request->validate([
            'judul' => 'required|string|max:255',
            'kategori' => 'required|string|max:100',
            'tanggal' => 'required|date',
            'isi' => 'required|string',
            'gambar' => 'nullable|image|mimes:jpg,jpeg,png|max:2048',
        ]);
        $kategoriMap = [
            'politik' => 'Politics',
            'bisnis' => 'Business',
            'olahraga' => 'Sports',
            'teknologi' => 'Technology',
        ];
        $validated['kategori'] = $kategoriMap[$validated['kategori']] ?? $validated['kategori'];

        $news = new News($validated);
        $news->user_id = auth()->id();
        $news->is_published = false;

        // Proses upload gambar
        if ($request->hasFile('gambar')) {
            $file = $request->file('gambar');
            $path = $file->store('news_images', 'public');
            $news->gambar = $path;
        }

        $news->save();
        return response()->json(['success' => true, 'news' => $news]);
    }

    public function publish($id)
    {
        $news = News::where('id', $id)->where('user_id', auth()->id())->firstOrFail();
        $news->is_published = true;
        $news->save();
        return response()->json(['success' => true, 'news' => $news]);
    }
}