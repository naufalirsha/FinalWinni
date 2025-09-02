<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class News extends Model
{
    protected $fillable = [
        'user_id',
        'judul',
        'kategori',
        'tanggal',
        'isi',
        'gambar',
        'is_published',
        'views',
    ];
    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
