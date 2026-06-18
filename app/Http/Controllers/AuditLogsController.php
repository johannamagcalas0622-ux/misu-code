<?php

namespace App\Http\Controllers;

use Spatie\Activitylog\Models\Activity;
use Inertia\Inertia;

class AuditLogController extends Controller
{
    public function index()
    {
        // Fetch logs with the user ("causer") who made the change
        $logs = Activity::with('causer')
            ->latest()
            ->paginate(50);

        return Inertia::render('MISU/audit-logs', [
            'logs' => $logs
        ]);
    }
}
