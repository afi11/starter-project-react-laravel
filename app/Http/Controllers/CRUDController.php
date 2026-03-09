<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\CRUD;
use Illuminate\Support\Facades\Storage;

class CRUDController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        // Ambil parameter pencarian dan limit dari request URL (default limit 10)
        $search = $request->input('search');
        $limit = $request->input('limit', 10);

        // Lakukan query ke database
        $cruds = CRUD::query()
            ->when($search, function ($query, $search) {
                $query->where('title', 'like', "%{$search}%")
                      ->orWhere('description', 'like', "%{$search}%");
            })
            ->latest()
            ->paginate($limit)
            ->withQueryString(); // Mempertahankan parameter URL saat pindah halaman

        // Kirim data ke tampilan React Inertia
        return inertia('crud/index', [
            'cruds' => $cruds,
            'filters' => $request->only(['search', 'limit']),
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'title'       => 'required|string|max:255',
            'description' => 'required|string',
            // Sesuaikan mimes dan max size (dalam KB) sesuai kebutuhan aplikasi Anda
            'file_path'   => 'nullable|file|mimes:jpg,jpeg,png,pdf,docx|max:5120', 
        ], [
            // Kustomisasi pesan error (opsional)
            'title.required' => 'Judul wajib diisi.',
            'file_path.mimes' => 'Format file tidak didukung.',
            'file_path.max' => 'Ukuran file maksimal 5MB.',
        ]);

        // Proses upload file jika ada
        if ($request->hasFile('file_path')) {
            $validated['file_path'] = $request->file('file_path')->store('uploads', 'public');
        }

        CRUD::create($validated);

        // Redirect dengan session flash message
        return redirect()->back()->with('success', 'Data berhasil ditambahkan!');
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, CRUD $crud)
    {
        $validated = $request->validate([
            'title'       => 'required|string|max:255',
            'description' => 'required|string',
            'file_path'   => 'nullable|file|mimes:jpg,jpeg,png,pdf,docx|max:5120',
        ]);

        // Cek apakah user mengunggah file baru
        if ($request->hasFile('file_path')) {
            // Hapus file lama jika ada
            if ($crud->file_path && Storage::disk('public')->exists($crud->file_path)) {
                Storage::disk('public')->delete($crud->file_path);
            }

            // Simpan file baru
            $validated['file_path'] = $request->file('file_path')->store('uploads', 'public');
        }

        $crud->update($validated);

        return redirect()->back()->with('success', 'Data berhasil diperbarui!');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(CRUD $crud)
    {
        // Hapus file fisik dari storage jika ada
        if ($crud->file_path && Storage::disk('public')->exists($crud->file_path)) {
            Storage::disk('public')->delete($crud->file_path);
        }

        // Hapus data dari database
        $crud->delete();

        return redirect()->back()->with('success', 'Data berhasil dihapus!');
    }
}
