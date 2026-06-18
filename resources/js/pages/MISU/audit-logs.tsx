import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AuthenticatedLayout from '@/layouts/app/app-sidebar-layout';
import { type BreadcrumbItem } from '@/types';


const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Audit Logs',
        href: '/MISU/audit-logs',
    },
];
interface Causer {
    id: number;
    name: string;
    email: string;
}

interface ActivityLog {
    id: number;
    description: string;
    event: string; // created, updated, deleted
    subject_type: string;
    properties: {
        attributes?: Record<string, any>;
        old?: Record<string, any>;
    };
    causer: Causer | null;
    created_at: string;
}

interface PaginationLink {
    url: string | null;
    label: string;
    active: boolean;
}

interface AuditLogsProps {
    logs: {
        data: ActivityLog[];
        links: PaginationLink[];
    };
}

export default function AuditLogs({ logs }: AuditLogsProps) {
    
    // Helper to style event badges dynamically
    const getEventBadge = (event: string) => {
        switch (event?.toLowerCase()) {
            case 'created':
                return 'bg-green-100 text-green-800 border-green-200';
            case 'updated':
                return 'bg-amber-100 text-amber-800 border-amber-200';
            case 'deleted':
                return 'bg-red-100 text-red-800 border-red-200';
            default:
                return 'bg-gray-100 text-gray-800 border-gray-200';
        }
    };

    // Clean up the model namespace strings (e.g., "App\Models\User" -> "User")
    const formatSubject = (subject: string) => {
        if (!subject) return 'System';
        return subject.split('\\').pop();
    };

    return (
        <AuthenticatedLayout breadcrumbs={breadcrumbs}>
            <Head title="Audit Logs" />
            <div className="p-6 max-w-7xl mx-auto">
                <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200 text-left">
                            <thead className="bg-gray-50">
                                <tr className='font-serif'>
                                    <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Timestamp</th>
                                    <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Action BY</th>
                                    <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Event</th>
                                    <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Target Module</th>
                                    <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Changes</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200 text-sm">
                                {logs.data.length > 0 ? (
                                    logs.data.map((log) => (
                                        <tr key={log.id} className="hover:bg-gray-50/70 transition">
                                            {/* Timestamp */}
                                            <td className="px-6 py-4 whitespace-nowrap text-gray-500">
                                                {new Date(log.created_at).toLocaleString()}
                                            </td>
                                            
                                            {/* Actor (Who did it) */}
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="font-medium text-gray-900">{log.causer?.name || 'System / Guest'}</div>
                                                <div className="text-xs text-gray-400">{log.causer?.email || 'N/A'}</div>
                                            </td>
                                            
                                            {/* Event Badge */}
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${getEventBadge(log.event || log.description)}`}>
                                                    {log.event || log.description}
                                                </span>
                                            </td>
                                            
                                            {/* Target Table/Model */}
                                            <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-700">
                                                {formatSubject(log.subject_type)}
                                            </td>
                                            
                                            {/* Changes Preview */}
                                            <td className="px-6 py-4 max-w-xs md:max-w-md">
                                                {log.properties?.attributes ? (
                                                    <div className="bg-gray-50 p-2 rounded text-xs font-mono max-h-24 overflow-y-auto space-y-1">
                                                        {Object.keys(log.properties.attributes).map((key) => (
                                                            <div key={key} className="truncate">
                                                                <span className="text-indigo-600 font-semibold">{key}:</span>{' '}
                                                                {log.properties.old?.[key] && (
                                                                    <span className="text-red-500 line-through mr-1">
                                                                        {JSON.stringify(log.properties.old[key])}
                                                                    </span>
                                                                )}
                                                                <span className="text-green-600">
                                                                    {JSON.stringify(log.properties.attributes?.[key])}
                                                                </span>
                                                            </div>
                                                        ))}
                                                    </div>
                                                ) : (
                                                    <span className="text-gray-400 text-xs italic">No payload recorded</span>
                                                )}
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={5} className="text-center py-8 text-gray-400 italic">
                                            No activity logs recorded yet.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination Footer Controls */}
                    {logs.links.length > 3 && (
                        <div className="bg-gray-50 px-6 py-3 border-t border-gray-200 flex items-center justify-center space-x-1">
                            {logs.links.map((link, idx) => (
                                <Link
                                    key={idx}
                                    href={link.url || '#'}
                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                    className={`px-3 py-1 text-xs rounded border transition ${
                                        link.active 
                                            ? 'bg-indigo-600 text-white border-indigo-600' 
                                            : 'bg-white text-gray-700 hover:bg-gray-100 border-gray-300'
                                    } ${!link.url ? 'opacity-40 cursor-not-allowed' : ''}`}
                                />
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}