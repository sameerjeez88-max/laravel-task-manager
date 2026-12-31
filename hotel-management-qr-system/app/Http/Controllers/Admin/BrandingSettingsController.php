<?php
namespace App\Http\Controllers\Admin;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

// White-label settings: client adds own logo, address and brand — no code change.
class BrandingSettingsController extends Controller {
  public function update(Request $request) {
    $data = $request->validate([
      'business_name' => 'required|string|max:120',
      'logo' => 'nullable|image|max:2048',
      'favicon' => 'nullable|image|max:512',
      'address' => 'required|string|max:255',
      'phone' => 'required|string|max:30',
      'whatsapp' => 'nullable|string|max:30',
      'email' => 'required|email',
      'website' => 'nullable|url',
      'currency' => 'required|string|size:3',
      'timezone' => 'required|timezone',
      'primary_color' => ['required', 'regex:/^#[0-9a-fA-F]{6}$/'],
      'secondary_color' => ['required', 'regex:/^#[0-9a-fA-F]{6}$/'],
      'invoice_footer' => 'nullable|string|max:255',
      'social_facebook' => 'nullable|url',
      'social_instagram' => 'nullable|url',
      'social_x' => 'nullable|url',
      'social_linkedin' => 'nullable|url',
    ]);
    if ($request->hasFile('logo')) {
      $data['logo_url'] = Storage::url($request->file('logo')->store('branding', 'public'));
    }
    if ($request->hasFile('favicon')) {
      $data['favicon_url'] = Storage::url($request->file('favicon')->store('branding', 'public'));
    }
    unset($data['logo'], $data['favicon']);
    // Persist to settings table; QR pages + invoices read this same record.
    \App\Models\Setting::updateOrCreate(['key' => 'branding'], ['value' => json_encode($data)]);
    return back()->with('success', 'Branding updated — logo and address now show on QR pages and invoices.');
  }
}
