{{-- Admin → Settings → Branding: client adds own logo, address, colors. No code change. --}}
<form method="POST" action="{{ route('admin.settings.branding') }}" enctype="multipart/form-data">
  @csrf
  <label>Business name <input name="business_name" value="{{ $branding['business_name'] ?? '' }}" required></label>
  <label>Logo <input type="file" name="logo" accept="image/*"></label>
  <label>Favicon <input type="file" name="favicon" accept="image/*"></label>
  <label>Address <input name="address" value="{{ $branding['address'] ?? '' }}" required></label>
  <label>Phone <input name="phone" value="{{ $branding['phone'] ?? '' }}" required></label>
  <label>WhatsApp <input name="whatsapp" value="{{ $branding['whatsapp'] ?? '' }}"></label>
  <label>Email <input type="email" name="email" value="{{ $branding['email'] ?? '' }}" required></label>
  <label>Website <input type="url" name="website" value="{{ $branding['website'] ?? '' }}"></label>
  <label>Currency <input name="currency" maxlength="3" value="{{ $branding['currency'] ?? 'USD' }}" required></label>
  <label>Timezone <input name="timezone" value="{{ $branding['timezone'] ?? 'UTC' }}" required></label>
  <label>Primary color <input type="color" name="primary_color" value="{{ $branding['primary_color'] ?? '#0f766e' }}"></label>
  <label>Secondary color <input type="color" name="secondary_color" value="{{ $branding['secondary_color'] ?? '#f59e0b' }}"></label>
  <label>Invoice footer <input name="invoice_footer" value="{{ $branding['invoice_footer'] ?? '' }}"></label>
  <label>Facebook <input type="url" name="social_facebook"></label>
  <label>Instagram <input type="url" name="social_instagram"></label>
  <label>X <input type="url" name="social_x"></label>
  <label>LinkedIn <input type="url" name="social_linkedin"></label>
  <button type="submit">Save branding</button>
</form>
{{-- QR guest page + invoice header (auto-filled from settings) --}}
<header>
  <img src="{{ $branding['logo_url'] ?? '/images/logo.png' }}" alt="logo">
  <h1>{{ $branding['business_name'] ?? '' }}</h1>
  <p>{{ $branding['address'] ?? '' }} · {{ $branding['phone'] ?? '' }}</p>
</header>
