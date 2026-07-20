import { type SharedData } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';
import { useEffect } from 'react';

export default function Welcome() {
    const { auth } = usePage<SharedData>().props;

    const getDashboardRoute = (role: string) => {
        switch (role) {
            case 'MISU': return 'MISU/dashboard';
            case 'Aide': return 'Aide/dashboard';
            default: return 'dashboard';
        }
    };

    const getFallbackUrl = (role: string) => {
        switch (role) {
            case 'MISU': return '/MISU/dashboard';
            case 'Aide': return '/Aide/dashboard';
            case 'Treasurer': return '/Treasurer/reports';
            default: return '/dashboard';
        }
    };

    useEffect(() => {
        if (auth?.user?.role) {
            try {
                window.location.href = route(getDashboardRoute(auth.user.role));
            } catch (e) {
                window.location.href = getFallbackUrl(auth.user.role);
            }
        }
    }, [auth]);

    if (auth?.user) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-[#FDFDFC] dark:bg-[#0a0a0a]">
                <p className="text-sm font-medium text-[#1b1b18] dark:text-[#EDEDEC]">Loading your workspace...</p>
            </div>
        );
    }

    return (
        <>
            <Head title="Welcome" />
            <div className="flex min-h-screen flex-col items-center bg-[#FDFDFC] p-6 text-[#1b1b18] lg:justify-center lg:p-8 dark:bg-[#0a0a0a]">
                <header className="mb-6 w-full max-w-[335px] text-sm lg:max-w-4xl">
                    <nav className="flex items-center justify-end gap-4">
                        <Link href={route('login')} className="inline-block px-5 py-1.5 text-sm text-[#1b1b18] dark:text-[#EDEDEC]">Log in</Link>
                        <Link href={route('register')} className="inline-block rounded-sm border border-[#19140035] px-5 py-1.5 text-sm text-[#1b1b18] dark:border-[#3E3E3A] dark:text-[#EDEDEC]">Register</Link>
                    </nav>
                </header>
            </div>
        </>
    );
}