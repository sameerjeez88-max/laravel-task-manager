<?php
namespace App\Http\Controllers;
use Illuminate\Http\Request;
// Sample Laravel controller — member registration + QR check-in.
class MemberController extends Controller
{
    public function store(Request $request)
    {
        $data = $request->validate([
            'name' => 'required|string|max:120',
            'phone' => 'required|string|max:30',
            'plan_id' => 'required|exists:plans,id',
        ]);
        // Member::create($data) + QR card generation in the full system.
        return response()->json(['message' => 'Member registered', 'data' => $data], 201);
    }
    public function checkIn(Request $request)
    {
        $request->validate(['qr_payload' => 'required|string']);
        // Verify signed payload, record attendance, return membership status.
        return response()->json(['message' => 'Checked in']);
    }
}
