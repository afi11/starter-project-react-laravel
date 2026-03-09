import { Link } from '@inertiajs/react';

interface PaginationProps {
    from: number;
    to: number;
    total: number;
    links: { url: string | null; label: string; active: boolean }[];
}

export default function Pagination({ from, to, total, links }: PaginationProps) {
    return (
        <div className="flex flex-col items-center justify-between gap-4 border-t border-gray-200 p-5 md:flex-row dark:border-gray-800">
            <div className="text-sm text-gray-500 dark:text-gray-400">
                Menampilkan <span className="font-medium text-gray-900 dark:text-white">{from || 0}</span> hingga <span className="font-medium text-gray-900 dark:text-white">{to || 0}</span> dari <span className="font-medium text-gray-900 dark:text-white">{total}</span> data
            </div>
            <div className="flex items-center gap-1">
                {links.map((link, index) => (
                    <Link
                        key={index}
                        href={link.url || '#'}
                        dangerouslySetInnerHTML={{ __html: link.label }}
                        className={`rounded-md border px-3 py-1 text-sm transition-colors ${
                            link.active ? 'bg-brand-500 border-brand-500 text-white' : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700'
                        } ${!link.url ? 'cursor-not-allowed opacity-50' : ''}`}
                        onClick={(e) => !link.url && e.preventDefault()}
                    />
                ))}
            </div>
        </div>
    );
}