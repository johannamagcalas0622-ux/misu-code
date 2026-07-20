<?php
namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Spatie\Permission\Models\Role;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rules;
use Illuminate\Validation\Rule;
use Spatie\Activitylog\Models\Activity;

class UserController extends Controller
{

    public function index()
    {
        return Inertia::render('MISU/manage-user', [
            'users' => User::with('roles')->latest()->get(),
            'roles' => Role::all()
        ]);
    }

    public function activityLogs()
    {
    return Inertia::render('MISU/audit-logs', [
        // Fetch logs with the user who caused the action, ordered newest first
        'logs' => Activity::with('causer')->latest()->paginate(20)
    ]);
    }

    // Process creating a new user
    public function store(Request $request, User $user){

        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users',
            'password' => ['required', Rules\Password::defaults()],
            'role' => ['required', 'string', 'exists:roles,name'],
        ]);

        $user = User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => Hash::make($request->password),
        ]);

        // $user->update(array_filter([
        // 'name' => $request->name,
        // 'email' => $request->email,
        // 'password' => $request->password ? Hash::make($request->password) : null,
        // 'role' => $request->role,
        // ]));

        // $user->update($updateData);

        $user->syncRoles($request->role);
        // // Assign the role to the database
        $user->assignRole($request->role);

        return redirect()->back()->with('message', 'User created successfully!');

        
    }

    public function updating(Request $request, User $user){
        $user->update(array_filter([
        'name' => $request->name,
        'email' => $request->email,
        'password' => $request->password ? Hash::make($request->password) : null,
        'role' => $request->role,
        ]));

        // $user->update($updateData);
        $user->syncRoles($request->role);
        $user->assignRole($request->role);

        redirect()->back()->with('message', 'User updated successfully!');
        

    }

    //     $user->update($updateData);



    public function destroy(User $user)
{
    $user->delete();
    return redirect()->back()->with('message', 'User deleted successfully!');
}
}