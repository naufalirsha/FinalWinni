<?php
// filepath: app/Http/Controllers/UserController.php
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;

class UserController extends Controller
{
    public function show()
    {
        $user = Auth::user();
        $news = $user->news()->orderByDesc('created_at')->get();
        return Inertia::render('user', [
            'user' => $user,
            'news' => $news
        ]);
    }

    public function update(Request $request)
    {
        Log::info('Fungsi update dipanggil', ['request' => $request->all(), 'hasFile' => $request->hasFile('profile_photo')]);
        $user = Auth::user();
        $data = $request->validate([
            'name' => 'required|string|max:255',
            'bio' => 'nullable|string',
            'location' => 'nullable|string|max:255',
            'email' => 'required|email|max:255',
            'profile_photo' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048',
        ]);
        try {
            if ($request->hasFile('profile_photo')) {
                Log::info('File upload terdeteksi', ['file' => $request->file('profile_photo')]);
                $file = $request->file('profile_photo');
                $filename = uniqid('profile_').'.'.$file->getClientOriginalExtension();
                $targetDir = public_path('profile_photos');
                if (!file_exists($targetDir)) {
                    mkdir($targetDir, 0777, true);
                }
                $file->move($targetDir, $filename);
                Log::info('File disimpan', ['path' => '/profile_photos/' . $filename]);
                $data['profile_photo'] = '/profile_photos/' . $filename;
            } else {
                Log::info('Tidak ada file upload');
            }
            $user->update($data);
            return response()->json(['success' => true, 'user' => $user]);
        } catch (\Exception $e) {
            Log::error('Gagal upload foto profile: ' . $e->getMessage());
            return response()->json(['success' => false, 'message' => 'Gagal upload foto profile: ' . $e->getMessage()], 500);
        }
    }
}