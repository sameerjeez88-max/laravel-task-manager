<?php
namespace App\Http\Controllers;
use Illuminate\Http\Request;
// Sample Laravel controller — appointment booking with conflict check.
class AppointmentController extends Controller
{
    public function store(Request $request)
    {
        $data = $request->validate([
            'patient_id' => 'required|exists:patients,id',
            'doctor_id' => 'required|exists:doctors,id',
            'date' => 'required|date',
            'start' => 'required|date_format:H:i',
            'end' => 'required|date_format:H:i|after:start',
        ]);
        // Conflict check + Appointment::create($data) in the full system.
        return response()->json(['message' => 'Appointment booked', 'data' => $data], 201);
    }
}
