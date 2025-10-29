<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Itinerary extends Model
{
    use HasFactory;

    protected $fillable = [
        'title',
        'date_from',
        'date_to',
        'location',
        'cover_image',
        'user_id'
    ];

    public function user() {
        return $this->belongsTo(User::class);
    }
}
