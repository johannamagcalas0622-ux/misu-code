<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class TreasurerController extends Controller
{

    public function reports(): Response {
        return Inertia::render('Treasurer/reports');
    }
    public function dashboardTreasurer(): Response{
        return Inertia::render('Treasurer/dashboard');
    }
}
