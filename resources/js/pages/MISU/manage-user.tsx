import React, { useState } from 'react';
import { useForm, Head, router } from '@inertiajs/react';
import { type BreadcrumbItem } from '@/types';
import AuthenticatedLayout from '@/layouts/app/app-sidebar-layout';

interface Role {
    id: number;
    name: string;
}

interface User {
    id: number;
    name: string;
    email: string;
    roles: Role[];
}

interface ManageUsersProps {
    users: User[];
    roles: Role[];
}

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Manage User',
        href: '/MISU/manage-user',
    },
];

export default function ManageUser({ users = [], roles = [] }: ManageUsersProps) {
    const [editingUser, setEditingUser] = useState<User | null>(null);

    const availableRoles = roles.length > 0 ? roles : [
        { id: 1, name: 'Aide' },
        { id: 2, name: 'Treasurer' },
        { id: 3, name: 'MISU' }
    ];

    // Form state for creating a user
    const createForm = useForm({
        name: '',
        email: '',
        password: '',
        role: '',
    });

    // Form state for editing an existing user
    const editForm = useForm({
        name: '',
        email: '',
        password: '', // Left blank unless updating password
        role: '',
    });

    // Create Request Handler
    const handleCreateSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        createForm.post('/MISU/manage-user', {
            onSuccess: () => createForm.reset(),
        });
    };

    // Open Edit State and pre-fill input values
    const startEdit = (user: User) => {
        setEditingUser(user);
        editForm.setData({
            name: user.name,
            email: user.email,
            password: '', 
            role: user.roles?.[0]?.name || '',
        });
    };

    // Update Request Handler
    const handleUpdateSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!editingUser) return;

        editForm.patch(`/MISU/manage-user/${editingUser.id}`, {
            onSuccess: () => setEditingUser(null),
        });
    };

    // Delete Request Handler
    const handleDelete = (userId: number) => {
        if (confirm('Are you absolutely sure you want to delete this user account?')) {
            router.delete(`/MISU/manage-user/${userId}`);
        }
    };

    return (
        <AuthenticatedLayout breadcrumbs={breadcrumbs}>
            <Head title="Manage User" />
            <div className="p-5 space-y-6">
                <h1 className="text-2xl font-bold text-gray-800"></h1>
                
                <div className="space-y-6">
                    
                    {/* Conditional Create or Edit Form */}
                    <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                        {editingUser ? (
                            // EDIT USER FORM
                            <div>
                                <div className="flex justify-between items-center mb-4">
                                    <h2 className="text-lg font-semibold text-amber-600 font-serif">Edit User ({editingUser.name})</h2>
                                    <button 
                                        onClick={() => setEditingUser(null)} 
                                        className="text-xs text-gray-400 hover:text-gray-600 underline"
                                    >
                                        Cancel Edit
                                    </button>
                                </div>
                                <form onSubmit={handleUpdateSubmit} className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Name</label>
                                        <input 
                                            type="text" 
                                            value={editForm.data.name} 
                                            onChange={e => editForm.setData('name', e.target.value)}
                                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-amber-500 focus:ring-amber-500"
                                        />
                                        {editForm.errors.name && <div className="text-red-500 text-xs mt-1">{editForm.errors.name}</div>}
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Email</label>
                                        <input 
                                            type="email" 
                                            value={editForm.data.email} 
                                            onChange={e => editForm.setData('email', e.target.value)}
                                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-amber-500 focus:ring-amber-500"
                                        />
                                        {editForm.errors.email && <div className="text-red-500 text-xs mt-1">{editForm.errors.email}</div>}
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Password <span className="text-gray-400 text-xs font-normal">(Leave blank to keep current)</span></label>
                                        <input 
                                            type="password" 
                                            value={editForm.data.password} 
                                            onChange={e => editForm.setData('password', e.target.value)}
                                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-amber-500 focus:ring-amber-500"
                                        />
                                        {editForm.errors.password && <div className="text-red-500 text-xs mt-1">{editForm.errors.password}</div>}
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Update Role</label>
                                        <select 
                                            value={editForm.data.role} 
                                            onChange={e => editForm.setData('role', e.target.value)}
                                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-amber-500 focus:ring-amber-500"
                                        >
                                            <option value="">Select a role</option>
                                            {availableRoles.map(role => (
                                                <option key={role.id} value={role.name}>
                                                    {role.name}
                                                </option>
                                            ))}
                                        </select>
                                        {editForm.errors.role && <div className="text-red-500 text-xs mt-1">{editForm.errors.role}</div>}
                                    </div>

                                    <button 
                                        type="submit" 
                                        disabled={editForm.processing}
                                        className="w-full bg-amber-600 text-white py-2 px-4 rounded-md hover:bg-amber-700 disabled:opacity-50 transition"
                                    >
                                        {editForm.processing ? 'Saving Changes...' : 'Save Updates'}
                                    </button>
                                </form>
                            </div>
                        ) : (
                            // CREATE USER FORM
                            <div>
                                <h2 className="text-lg font-semibold mb-4 text-gray-700 font-serif">Create New User</h2>
                                <form onSubmit={handleCreateSubmit} className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Name</label>
                                        <input 
                                            type="text" 
                                            value={createForm.data.name} 
                                            onChange={e => createForm.setData('name', e.target.value)}
                                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                        />
                                        {createForm.errors.name && <div className="text-red-500 text-xs mt-1">{createForm.errors.name}</div>}
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Email</label>
                                        <input 
                                            type="email" 
                                            value={createForm.data.email} 
                                            onChange={e => createForm.setData('email', e.target.value)}
                                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                        />
                                        {createForm.errors.email && <div className="text-red-500 text-xs mt-1">{createForm.errors.email}</div>}
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Password</label>
                                        <input 
                                            type="password" 
                                            value={createForm.data.password} 
                                            onChange={e => createForm.setData('password', e.target.value)}
                                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                        />
                                        {createForm.errors.password && <div className="text-red-500 text-xs mt-1">{createForm.errors.password}</div>}
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Assign Role</label>
                                        <select 
                                            value={createForm.data.role} 
                                            onChange={e => createForm.setData('role', e.target.value)}
                                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                        >
                                            <option value="">Select a role</option>
                                            {availableRoles.map(role => (
                                                <option key={role.id} value={role.name}>
                                                    {role.name}
                                                </option>
                                            ))}
                                        </select>
                                        {createForm.errors.role && <div className="text-red-500 text-xs mt-1">{createForm.errors.role}</div>}
                                    </div>

                                    <button 
                                        type="submit" 
                                        disabled={createForm.processing}
                                        className="w-full bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700 disabled:opacity-50 transition"
                                    >
                                        {createForm.processing ? 'Creating...' : 'Create User'}
                                    </button>
                                </form>
                            </div>
                        )}
                    </div>

                    {/* RIGHT PANEL: Users Database List Table */}
                    <div className=" bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                        <h2 className="text-lg font-semibold mb-4 text-gray-700 font-serif">Registered Users</h2>
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Roles</th>
                                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {users.map((user) => (
                                        <tr key={user.id} className={editingUser?.id === user.id ? 'bg-amber-50/50' : ''}>
                                            <td className="px-6 py-4 text-sm font-medium text-gray-900">{user.name}</td>
                                            <td className="px-6 py-4 text-sm text-gray-500">{user.email}</td>
                                            <td className="px-6 py-4 text-sm">
                                                {user.roles && user.roles.length > 0 ? (
                                                    user.roles.map((role) => (
                                                        <span key={role.id} className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-100 text-blue-800 mr-1">
                                                            {role.name}
                                                        </span>
                                                    ))
                                                ) : (
                                                    <span className="text-gray-400 italic text-xs">No Role Assigned</span>
                                                )}
                                            </td>
                                            {/* Action Buttons Column */}
                                            <td className="px-6 py-4 text-sm font-medium text-right space-x-3 whitespace-nowrap">
                                                <button 
                                                    onClick={() => startEdit(user)}
                                                    className="text-indigo-600 hover:text-indigo-900 transition underline cursor-pointer"
                                                >
                                                    Edit
                                                </button>
                                                <button 
                                                    onClick={() => handleDelete(user.id)}
                                                    className="text-red-600 hover:text-red-900 transition underline cursor-pointer"
                                                >
                                                    Delete
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}