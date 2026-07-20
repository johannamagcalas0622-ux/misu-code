<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Http\Requests\Auth\LoginRequest;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Inertia\Response;

class AuthenticatedSessionController extends Controller
{
    /**
     * Show the login page.
     */
    public function create(Request $request): Response
    {
        return Inertia::render('auth/login', [
            'canResetPassword' => Route::has('password.request'),
            'status' => $request->session()->get('status'),
        ]);
    }

    /**
     * Handle an incoming authentication request.
     */
    public function store(LoginRequest $request): RedirectResponse
    {
        $request->authenticate();

        $request->session()->regenerate();

        // 🚀 DYNAMIC ROLE-BASED REDIRECT
        $user = Auth::user();

        // Check for specific roles and redirect using named routes if you have them,
        // or string URLs if preferred. (Using route names like route('MISU/dashboard') is best practice)
        if ($user->role === 'MISU') {
            return redirect()->intended(route('MISU/dashboard', absolute: false));
        }
    
        if ($user->role === 'Aide') {
            return redirect()->intended('Aide/dashboard');
        }

        if ($user->role === 'Treasurer') {
            return redirect()->intended('Treasurer/reports');
        }

        // Default fallback if no special role is matched
        return redirect()->intended(route('dashboard', absolute: false));
    }

    /**
     * Destroy an authenticated session.
     */
    public function destroy(Request $request): RedirectResponse
    {
        Auth::guard('web')->logout();

        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect('/');
    }
}