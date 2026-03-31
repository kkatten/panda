<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Dessert;
use Illuminate\Http\JsonResponse;

class DessertController extends Controller
{
    public function index(): JsonResponse
    {
        $desserts = Dessert::query()
            ->where('is_active', true)
            ->orderBy('sort_order')
            ->orderBy('id')
            ->get([
                'id',
                'name',
                'slug',
                'description',
                'price',
                'image_path',
            ]);

        return response()->json([
            'data' => $desserts,
        ]);
    }
}