<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Controllers\MISUController;
use App\Http\Controllers\AideController;
use App\Http\Controllers\TreasurerController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\AuditLogsController;
use Spatie\Activitylog\Models\Activity;

// route after opening the website
Route::get('/', function () {
    return Inertia::render('welcome');
})->name('home');
  
// Auth::routes();

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('/dashboard', function () {
        return Inertia::render('/welcome');
    })->name('dashboard');

    // route for accessing the MISU interface
    Route::middleware(['role:MISU'])->group(function () {
        Route::get('/MISU/dashboard', [MISUController::class, 'dashboardMisu'])->name('dashboard.dashboardMISU'); //for dashboard
        Route::get('/MISU/manage-user', [MISUController::class, 'manageUser']);
        Route::get('/MISU/audit-logs', [MISUController::class, 'auditLogs']);
        Route::get('/MISU/manage-user', [UserController::class, 'index'])->name('users.index'); 
        Route::post('/MISU/manage-user/', [UserController::class, 'store'])->name('users.store'); // for creating user
        Route::post('/MISU/manage-user/{user}', [UserController::class, 'updating'])->name('users.updating'); // for updating
        Route::delete('/MISU/manage-user/{user}', [UserController::class, 'destroy'])->name('users.destroy'); // for deleting

    });

    Route::middleware(['role:Aide'])->group(function () {
        Route::get('/Aide/dashboard', [AideController::class, 'dashboardAide'])->name('dashboard.dashboardAide');
        Route::get('/Aide/access', [AideController::class, 'collection']);
    });

    Route::middleware(['role:Treasurer'])->group(function () {
        Route::get('/Treasurer/dashboard', [TreasurerController::class, 'dashboardTreasurer']);
        Route::get('/Treasurer/reports', [TreasurerController::class, 'reports']); 
    });

});

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
