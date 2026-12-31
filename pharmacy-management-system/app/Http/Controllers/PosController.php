<?php
namespace App\Http\Controllers;
use Illuminate\Http\Request;
// Sample Laravel controller — POS sale with batch/expiry-safe stock deduction.
class PosController extends Controller
{
    public function store(Request $request)
    {
        $data = $request->validate([
            'items' => 'required|array|min:1',
            'items.*.medicine_id' => 'required|exists:medicines,id',
            'items.*.qty' => 'required|integer|min:1',
            'discount_rate' => 'nullable|numeric|min:0|max:1',
        ]);
        // FEFO batch deduction (never expired), invoice + receipt in the full system.
        return response()->json(['message' => 'Sale completed', 'data' => $data], 201);
    }
}
