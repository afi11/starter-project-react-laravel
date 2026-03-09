import { ReactNode } from 'react';

export interface Column<T> {
    header: string;
    field?: keyof T;
    className?: string; 
    render?: (item: T, rowIndex: number) => ReactNode; 
}

interface TableProps<T> {
    columns: Column<T>[];
    data: T[];
    emptyMessage?: string;
}

export default function Table<T>({ columns, data, emptyMessage = "Tidak ada data ditemukan." }: TableProps<T>) {
    return (
        <div className="overflow-x-auto">
            <table className="w-full table-auto">
                <thead>
                    <tr className="bg-gray-50 text-left dark:bg-gray-800">
                        {columns.map((col, idx) => (
                            <th key={idx} className={`px-5 py-4 font-medium text-gray-900 dark:text-white ${col.className || ''}`}>
                                {col.header}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {data.length > 0 ? (
                        data.map((item, rowIndex) => (
                            <tr 
                                key={(item as any).id || rowIndex} 
                                className="border-b border-gray-200 transition hover:bg-gray-50 dark:border-gray-800 dark:hover:bg-gray-800/50"
                            >
                                {columns.map((col, colIndex) => (
                                    <td key={colIndex} className="px-5 py-4 text-sm text-gray-700 dark:text-gray-300">
                                        {col.render 
                                            ? col.render(item, rowIndex) 
                                            : col.field ? String(item[col.field] || '') : ''}
                                    </td>
                                ))}
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan={columns.length} className="py-8 text-center text-sm text-gray-500 dark:text-gray-400">
                                {emptyMessage}
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}