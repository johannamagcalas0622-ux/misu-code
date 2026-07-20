<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;
use Spatie\Activitylog\Models\Activity;
use app\Models\User;


class MISUController extends Controller
{
    public function dashboardMisu(): Response{
        $logs = Activity::with('causer')->latest()->paginate(5);
        $numberofusers = User::count();
        $logss = Activity::count();
        return Inertia::render('MISU/dashboard', [
        'logss' => $logss,
        'logs' => $logs,
        'numberofusers' => $numberofusers
    ]);
    }
    public function manageUser(): Response{
        return Inertia::render('MISU/manage-user');
    }
    
    public function auditLogs(): Response{
        $logs = Activity::with('causer')->latest()->paginate(10);
        return Inertia::render('MISU/audit-logs', ['logs' => $logs]); 
    }
}
