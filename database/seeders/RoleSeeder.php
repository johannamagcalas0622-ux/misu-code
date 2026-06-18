<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Role;

class RoleSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // This ensures the roles are inserted into the database table for the 'web' guard
        Role::firstOrCreate(['name' => 'Aide', 'guard_name' => 'web']);
        Role::firstOrCreate(['name' => 'Treasurer', 'guard_name' => 'web']);
        Role::firstOrCreate(['name' => 'MISU', 'guard_name' => 'web']);
    }
}
