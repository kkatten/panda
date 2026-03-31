<?php

use App\Http\Controllers\Api\DessertController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/desserts', [DessertController::class, 'index']);

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');