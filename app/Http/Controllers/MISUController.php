<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class MISUController extends Controller
{
    public function dashboardMisu(): Response{
        return Inertia::render('MISU/dashboard');
    }
    public function manageUser(): Response{
        return Inertia::render('MISU/manage-user');
    }
    
    public function auditLogs(): Response{
        return Inertia::render('MISU/audit-logs'); 
    }
}
