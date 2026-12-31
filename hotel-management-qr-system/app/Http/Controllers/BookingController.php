<?php
namespace App\Http\Controllers;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
class BookingController extends Controller {
  public function store(Request $request): JsonResponse {
    $data = $request->validate([
      'room_id' => 'required|exists:rooms,id',
      'guest_name' => 'required|string|max:120',
      'check_in' => 'required|date',
      'check_out' => 'required|date|after:check_in',
    ]);
    // Availability + QR guest token creation handled in BookingService.
    return response()->json(['status' => 'booked', 'data' => $data], 201);
  }
  public function guestServices(string $room): JsonResponse {
    return response()->json(['room' => $room, 'services' => ['room-service','housekeeping','laundry','late-checkout']]);
  }
}
