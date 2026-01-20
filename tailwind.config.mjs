/** @type {import('tailwindcss').Config} */
export default {
    content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: '#2563eb', // Azul tecnológico
                    dark: '#1d4ed8',
                },
                secondary: {
                    DEFAULT: '#10b981', // Verde éxito (WhatsApp)
                    dark: '#059669',
                },
                accent: {
                    DEFAULT: '#f97316', // Naranja alerta/oferta
                    dark: '#ea580c',
                },
                background: '#f8fafc',
                surface: '#ffffff',
                text: {
                    DEFAULT: '#1f2937',
                    muted: '#6b7280',
                }
            },
            fontFamily: {
                heading: ['Poppins', 'Inter', 'sans-serif'],
                body: ['Inter', 'system-ui', 'sans-serif'],
            },
            boxShadow: {
                'premium': '0 4px 20px -2px rgba(0, 0, 0, 0.05), 0 2px 10px -2px rgba(0, 0, 0, 0.03)',
                'premium-hover': '0 10px 30px -5px rgba(0, 0, 0, 0.1), 0 8px 15px -5px rgba(0, 0, 0, 0.05)',
            }
        },
    },
    plugins: [],
}
