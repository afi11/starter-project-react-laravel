<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CRUD extends Model
{
    protected $table = 'crud';

    protected $fillable = [
        'title',
        'description',
        'file_path',
    ];
}
