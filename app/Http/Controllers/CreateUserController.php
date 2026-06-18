<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;



class CreateUserController extends Controller
{
    public function createUser(): Response {
        return Inertia::render('MISU/managing-user/create-user');
    }

    public function userList(): Response {
        return Inertia:: render('MISU/managing-user/user-list');
    }
}
