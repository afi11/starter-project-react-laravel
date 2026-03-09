import { useState, useEffect, useRef } from 'react';
import { Head, router } from '@inertiajs/react';
import AppLayout from '@/layouts/AppLayout';
import Pagination from '@/components/ui/pagination/pagination';
import Modal from '@/components/ui/modal/modal';
import Toast from '@/components/ui/toast/toast';
import CrudForm from './partials/crudform';
import Table, { Column } from '@/components/tables/table'; // Import komponen Table

interface Props {
    cruds: any; 
    filters: any;
}

export default function CrudIndex({ cruds, filters }: Props) {
    const [search, setSearch] = useState(filters.search || '');
    const [limit, setLimit] = useState(filters.limit || 10);
    
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingItem, setEditingItem] = useState<any | null>(null);

    const isInitialRender = useRef(true);

    useEffect(() => {
        if (isInitialRender.current) {
            isInitialRender.current = false;
            return;
        }
        const timeout = setTimeout(() => {
            router.get('/crud', { search, limit }, { preserveState: true, replace: true });
        }, 300);
        return () => clearTimeout(timeout);
    }, [search, limit]);

    const handleAdd = () => {
        setEditingItem(null);
        setIsModalOpen(true);
    };

    const handleEdit = (item: any) => {
        setEditingItem(item);
        setIsModalOpen(true);
    };

    const handleDelete = (id: number) => {
        if (confirm('Apakah Anda yakin ingin menghapus data ini?')) {
            router.delete(`/crud/${id}`, { preserveScroll: true });
        }
    };

    // Definisikan struktur tabel Anda di sini
    const columns: Column<any>[] = [
        {
            header: "No",
            className: "w-16",
            // Kalkulasi nomor urut menggunakan "from" dari paginasi Laravel
            render: (_, index) => cruds.from + index 
        },
        {
            header: "Judul",
            field: "title" // Langsung cetak teks dari database
        },
        {
            header: "Deskripsi",
            // Custom render untuk memotong teks panjang
            render: (item) => item.description.length > 50 
                ? `${item.description.substring(0, 50)}...` 
                : item.description
        },
        {
            header: "File",
            // Custom render untuk link file
            render: (item) => item.file_path ? (
                <a href={`/storage/${item.file_path}`} target="_blank" className="text-brand-500 hover:underline">
                    Lihat
                </a>
            ) : <span className="italic text-gray-400">-</span>
        },
        {
            header: "Aksi",
            className: "w-32 text-center",
            // Custom render untuk tombol aksi
            render: (item) => (
                <div className="flex justify-center gap-3">
                    <button onClick={() => handleEdit(item)} className="text-blue-500 hover:text-blue-700">Edit</button>
                    <button onClick={() => handleDelete(item.id)} className="text-red-500 hover:text-red-700">Hapus</button>
                </div>
            )
        }
    ];

    return (
        <AppLayout>
            <Head title="Data CRUD" />
            <Toast />

            <div className="flex flex-col gap-6">
                <div className="flex items-center justify-between">
                    <h2 className="text-title-md2 font-semibold text-black dark:text-white">Data Manajemen</h2>
                    <button onClick={handleAdd} className="bg-brand-500 hover:bg-brand-600 inline-flex items-center justify-center rounded-md px-5 py-2 text-sm font-medium text-white transition">
                        + Tambah Data
                    </button>
                </div>

                <div className="rounded-xl border border-gray-200 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900">
                    <div className="flex flex-col items-center justify-between gap-4 border-b border-gray-200 p-5 md:flex-row dark:border-gray-800">
                        <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                            <span>Tampilkan</span>
                            <select value={limit} onChange={(e) => setLimit(e.target.value)} className="rounded-lg border border-gray-300 bg-transparent px-3 py-1.5 outline-none dark:border-gray-700 dark:text-white">
                                <option value="10">10</option>
                                <option value="25">25</option>
                                <option value="50">50</option>
                            </select>
                            <span>data</span>
                        </div>
                        <div className="w-full md:w-72">
                            <input type="text" placeholder="Cari..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2 text-sm outline-none dark:border-gray-700 dark:text-white" />
                        </div>
                    </div>

                    {/* Memanggil Komponen Table Reusable */}
                    <Table columns={columns} data={cruds.data} emptyMessage="Tidak ada data." />

                    <Pagination from={cruds.from} to={cruds.to} total={cruds.total} links={cruds.links} />
                </div>
            </div>

            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={editingItem ? 'Edit Data' : 'Tambah Data'}>
                <CrudForm item={editingItem} onSuccess={() => setIsModalOpen(false)} onCancel={() => setIsModalOpen(false)} />
            </Modal>
        </AppLayout>
    );
}