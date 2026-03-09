import { useEffect, useState } from 'react';
import { usePage } from '@inertiajs/react';

export default function Toast() {
    // Asumsi flash message dikirim dari HandleInertiaRequests.php
    const { flash } = usePage<{ flash?: { success?: string; error?: string } }>().props;
    const [visible, setVisible] = useState(false);
    const [message, setMessage] = useState('');
    const [type, setType] = useState<'success' | 'error'>('success');

    useEffect(() => {
        if (flash?.success || flash?.error) {
            setMessage(flash.success || flash.error || '');
            setType(flash.success ? 'success' : 'error');
            setVisible(true);
            const timer = setTimeout(() => setVisible(false), 3000);
            return () => clearTimeout(timer);
        }
    }, [flash]);

    if (!visible) return null;

    return (
        <div className={`fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-lg px-4 py-3 text-white shadow-lg transition-all ${type === 'success' ? 'bg-green-500' : 'bg-red-500'}`}>
            <span className="text-sm font-medium">{message}</span>
            <button onClick={() => setVisible(false)} className="ml-2 opacity-80 hover:opacity-100">
                &times;
            </button>
        </div>
    );
}