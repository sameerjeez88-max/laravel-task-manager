<?php
use Illuminate\Support\Facades\Route;
Route::apiResource('bookings', BookingController::class);
Route::get('slots', [SlotController::class,'index']);
