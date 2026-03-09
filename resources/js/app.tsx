import { createInertiaApp } from '@inertiajs/react';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

// 1. Import CSS Utama & Plugin dari Template
import '../css/app.css'; // Pastikan ini mengarah ke file tailwind/css utama Anda
import "swiper/swiper-bundle.css";
import "flatpickr/dist/flatpickr.css";

// 2. Import Hooks & Providers dari Template
import { initializeTheme } from '@/hooks/use-appearance';
import { ThemeProvider } from "@/context/ThemeContext";
import { AppWrapper } from "@/components/common/PageMeta";

const appName = import.meta.env.VITE_APP_NAME || 'Laravel';

createInertiaApp({
    title: (title) => (title ? `${title} - ${appName}` : appName),
    resolve: (name) =>
        resolvePageComponent(
            `./pages/${name}.tsx`, 
            import.meta.glob('./pages/**/*.tsx'),
        ),
    setup({ el, App, props }) {
        const root = createRoot(el);

        root.render(
            <StrictMode>
                {/* 3. Bungkus aplikasi Inertia dengan Provider dari Template */}
                <ThemeProvider>
                    <AppWrapper>
                        <App {...props} />
                    </AppWrapper>
                </ThemeProvider>
            </StrictMode>,
        );
    },
    progress: {
        color: '#4B5563',
    },
});

// This will set light / dark mode on load...
initializeTheme();