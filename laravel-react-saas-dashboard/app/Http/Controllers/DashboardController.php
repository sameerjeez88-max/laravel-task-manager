<?php
namespace App\Http\Controllers;
use Illuminate\Http\JsonResponse;
class DashboardController extends Controller {
  public function __invoke(): JsonResponse {
    return response()->json(['kpis'=>['mrr'=>0,'active_users'=>0],'widgets'=>[]]);
  }
}
