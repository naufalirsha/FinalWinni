
<?php

use Illuminate\Http\Request;

use App\Http\Controllers\CommentController;
// Komentar
Route::post('/comments', [CommentController::class, 'store'])->middleware(['auth']);
Route::get('/comments/{news_id}', [CommentController::class, 'index'])->middleware(['auth']);
Route::delete('/comments/{id}', [CommentController::class, 'destroy'])->middleware(['auth']);

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Controllers\UserController;
use App\Http\Controllers\NewsController;
use App\Models\News;


// Halaman utama redirect ke login
Route::get('/', function () {
    return redirect('/login');
});

// Dashboard (hanya untuk user yang sudah login)
use App\Models\News as NewsModel;
Route::get('/dashboard', function () {
    $news = NewsModel::where('is_published', true)->orderByDesc('created_at')->get();
    $news = NewsModel::where('is_published', true)
        ->with('user:id,name')
        ->orderByDesc('created_at')
        ->get();
    return Inertia::render('dashboard', ['news' => $news]);
})->middleware(['auth', 'verified'])->name('dashboard');

// Sports page
Route::get('/sports', function () {
    $sportsNews = NewsModel::where('kategori', 'sports')
        ->where('is_published', true)
        ->with('user:id,name')
        ->orderByDesc('views')
        ->get();
    return Inertia::render('sports', [
        'sportsNews' => $sportsNews,
    ]);
});

// Business page
Route::get('/business', function () {
    $businessNews = NewsModel::where('kategori', 'business')
        ->where('is_published', true)
        ->with('user:id,name')
        ->orderByDesc('views')
        ->get();
    return Inertia::render('business', [
        'businessNews' => $businessNews,
    ]);
});

// Politics page
Route::get('/politics', function () {
    $politicsNews = NewsModel::where('kategori', 'politics')
        ->where('is_published', true)
        ->with('user:id,name')
        ->orderByDesc('views')
        ->get();
    return Inertia::render('politics', [
        'politicsNews' => $politicsNews,
    ]);
});


use Illuminate\Support\Facades\DB;
Route::get('/user-news-detail/{id}', function ($id) {
    $news = News::with('user:id,name')->find($id);
    $auth = auth()->user();
    if ($news && $auth) {
        $alreadyViewed = DB::table('news_views')
            ->where('user_id', $auth->id)
            ->where('news_id', $news->id)
            ->exists();
        if (!$alreadyViewed) {
            $news->increment('views');
            DB::table('news_views')->insert([
                'user_id' => $auth->id,
                'news_id' => $news->id,
                'created_at' => now(),
                'updated_at' => now(),
            ]);
        }
    }
    return Inertia::render('user-news-detail', [
        'news' => $news,
        'auth' => $auth ? ['id' => $auth->id] : null,
    ]);
})->middleware(['auth']);

// New News page
Route::inertia('/new-news', 'new-news')->middleware(['auth']);

// User profile route
Route::get('/user', [UserController::class, 'show'])->middleware(['auth']);
Route::put('/user/profile', [UserController::class, 'update'])->middleware(['auth']);
Route::post('/user/profile', [UserController::class, 'update'])->middleware(['auth']);

Route::post('/news', [NewsController::class, 'store'])->middleware(['auth']);
Route::post('/news/{id}/publish', [NewsController::class, 'publish'])->middleware(['auth']);
Route::delete('/news/{id}', [NewsController::class, 'destroy'])->middleware(['auth']);

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';