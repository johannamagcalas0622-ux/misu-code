<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Controllers\MISUController;
use App\Http\Controllers\AideController;
use App\Http\Controllers\TreasurerController;
use App\Http\Controllers\UserController;
use Spatie\Activitylog\Models\Activity;

Route::get('/', function () {
    return Inertia::render('welcome');
})->name('home');

Route::middleware(['auth'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');
    Route::get('MISU/dashboard', [MISUController::class, 'dashboardMisu']);
});

Route::get('MISU/manage-user', [MISUController::class, 'manageUser']);
Route::get('MISU/audit-logs', [MISUController::class, 'auditLogs']);
Route::get('Treasurer/reports', [TreasurerController::class, 'reports']);
Route::get('Aide/access', [AideController::class, 'collection']);
Route::get('/create-user', );

Route::middleware(['auth'])->group(function () {
    Route::get('MISU/manage-user', [UserController::class, 'index'])->name('users.index');
    Route::post('MISU/manage-user', [UserController::class, 'store'])->name('users.store');
});

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('/MISU/audit-logs', [UserController::class, 'activityLogs'])->name('audit-logs.index');
});
require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
