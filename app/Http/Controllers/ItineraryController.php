<?php

namespace App\Http\Controllers;

use App\Models\Itinerary;
use Illuminate\Http\Request;

class ItineraryController extends Controller
{
    
    /**
     * Display the user's profile form.
     */
    public function create(Request $request): Response
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'date_from' => 'required|date',
            'date_to' => 'required|date',
            'cover_image' => 'nullable|image|mimes:jpeg,png,jpg,gif,svg|max:2048',
            'location' => 'nullable|string|max:255'
        ]);
    
        if($request->hasFile('cover_image')) {
            $imageName = time().'.'.$request->cover_image->extension();
            $request->cover_image->move(public_path('images'), $imageName);
            $validated['cover_image'] = $imageName;
        }
    
        $validated['user_id'] = Auth::id(); // Assign the authenticated user's ID
    
        Itinerary::create($validated);
        
        return ();
    }
}
