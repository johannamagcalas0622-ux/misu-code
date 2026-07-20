<?php

use App\Http\Middleware\HandleInertiaRequests;
use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;
use Illuminate\Http\Middleware\AddLinkHeadersForPreloadedAssets;
use Illuminate\Http\Request;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware) {
        $middleware->web(append: [
            HandleInertiaRequests::class,
            AddLinkHeadersForPreloadedAssets::class,
        ]);

        // 2. Register your aliases safely inside the SAME block
        $middleware->alias([
            'role' => \App\Http\Middleware\CheckRole::class,
        ]);
        $middleware->redirectUsersTo(function (Request $request) {
            $user = Auth::user();

            if (!$user) {
                return route('login');
            }

            // Route returning users to their dedicated interface instantly
            switch ($user->role) {
                case 'MISU':
                    return '/MISU/dashboard';
                case 'Aide':
                    return '/Aide/dashboard';
                case 'Treasurer':
                    return '/Treasurer/reports';
                default:
                    return '/dashboard'; // Standard fallback user role
            }
        });

    })
    ->withExceptions(function (Exceptions $exceptions) {
        // You can leave this empty or customize error handling behavior later
    })->create();