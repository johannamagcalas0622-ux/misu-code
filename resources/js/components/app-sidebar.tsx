import { NavFooter } from '@/components/nav-footer';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from '@/components/ui/sidebar';
import { type NavItem } from '@/types';
import { Link } from '@inertiajs/react';
import { BookOpen, Folder, Shield, Settings, LayoutGrid } from 'lucide-react';
import AppLogo from './app-logo';
import { usePage } from '@inertiajs/react';


export function AppSidebar() {
const {auth} = usePage().props;
const userRole = auth?.user?.role || 'user' //this use to show the role of the user in the sidebar

const mainNavItems: NavItem[] = [
    {
        title: 'Dashboard',
        url: '/dashboard',
        icon: LayoutGrid,
    },
];

const misuNavItems: NavItem[] = [
    {
        title: 'MISU Dashboard',
        url: '/MISU/dashboard',
        icon: LayoutGrid,
    },
];

const aideNavItems: NavItem[] = [
    {
        title: 'Administrative Aide Dashboard',
        url: '/Aide/dashboard',
        icon: LayoutGrid,
    },
];

const treasurerNavItems: NavItem[] = [
    {
        title: 'Treasurer Dashboard',
        url: '/Treasurer/dashboard',
        icon: LayoutGrid,
    },
];

// MISU WORK
const manageuserNavItems: NavItem[] = [
    {
        title: 'Manage User',
        url: '/MISU/manage-user',
        icon: LayoutGrid,
    },
]
const auditlogsNavItems: NavItem[] = [
    {
        title: 'Audit Logs',
        url: '/MISU/audit-logs',
        icon: LayoutGrid,
    },
]

// Treasurer work
const reportsNavItems: NavItem[] = [
    {
        title: 'Reports',
        url: '/Treasurer/reports',
        icon: LayoutGrid,
    },
];

// AIde works
const collectionNavItems: NavItem[] = [
    {
        title: 'Collection',
        url: '/Aide/access',
        icon: LayoutGrid,
    },
];


            let roleBasedNavItems = [...mainNavItems]
            if(userRole === 'MISU'){
                roleBasedNavItems = [...misuNavItems,...manageuserNavItems,...auditlogsNavItems];
            }
            if(userRole === 'Aide'){
                roleBasedNavItems = [...aideNavItems,...collectionNavItems];
            }
            if(userRole === 'Treasurer'){
                roleBasedNavItems = [...treasurerNavItems,...reportsNavItems];
            }




const footerNavItems: NavItem[] = [
    // {
    //     title: 'Repository',
    //     url: 'https://github.com/laravel/react-starter-kit',
    //     icon: Folder,
    // },
    // {
    //     title: 'Documentation',
    //     url: 'https://laravel.com/docs/starter-kits',
    //     icon: BookOpen,
    // },
];


    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href="/dashboard" prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={roleBasedNavItems} />
            </SidebarContent>

            <SidebarFooter>
                <NavFooter items={footerNavItems} className="mt-auto" />
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
