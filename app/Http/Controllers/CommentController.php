<?php
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Comment;
use App\Models\News;
use Inertia\Inertia;

class CommentController extends Controller
{
    public function store(Request $request)
    {
        $request->validate([
            'news_id' => 'required|exists:news,id',
            'content' => 'required|string|max:1000',
        ]);
        $comment = Comment::create([
            'user_id' => auth()->id(),
            'news_id' => $request->news_id,
            'content' => $request->content,
        ]);
        return response()->json(['success' => true, 'comment' => $comment]);
    }

    public function index($news_id)
    {
        $comments = Comment::with('user:id,name')
            ->where('news_id', $news_id)
            ->orderByDesc('created_at')
            ->get();
        return response()->json(['comments' => $comments]);
    }

    public function destroy($id)
    {
        $comment = Comment::find($id);
        if (!$comment) {
            return response()->json(['success' => false, 'message' => 'Comment not found'], 404);
        }
        if ($comment->user_id !== auth()->id()) {
            return response()->json(['success' => false, 'message' => 'Unauthorized'], 403);
        }
        $comment->delete();
        return response()->json(['success' => true]);
    }
}
