<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class aIDEController extends Controller
{
    public function collection(): Response {
        return Inertia::render('Aide/access');
    }
    public function dashboardAide(): Response{
        return Inertia::render('MISU/dashboard');
    }
}
