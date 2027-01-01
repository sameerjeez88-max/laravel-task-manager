<?php

namespace App\Http\Controllers;

use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

/**
 * Medical Tourism Automation — coordination endpoints (sample).
 * Coordination only: no medical advice, diagnosis or price quotes here.
 * Clinical decisions stay with licensed doctors.
 */
class MedicalTourismController extends Controller
{
    /** Website chatbot intake: collect country, treatment, location, budget. */
    public function storeEnquiry(Request $request): JsonResponse
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'country' => ['required', 'string', 'max:80'],
            'treatment' => ['required', 'string', 'max:160'],
            'preferred_location' => ['required', 'string', 'max:120'],
            'budget_band' => ['required', 'string', 'max:40'],
            'contact' => ['required', 'string', 'max:120'],
        ]);

        // Persist enquiry with stage = enquiry, then notify coordination team.
        return response()->json([
            'message' => 'Enquiry received. Our coordination team will contact you. '
                . 'Medical advice is provided only by your treating doctor.',
            'stage' => 'enquiry',
            'data' => $data,
        ], 201);
    }

    /** Central dashboard summary for the coordination team. */
    public function dashboard(): JsonResponse
    {
        return response()->json([
            'enquiries' => 0,
            'qualified_patients' => 0,
            'consultations_booked' => 0,
            'travel_stage' => [],
        ]);
    }
}
