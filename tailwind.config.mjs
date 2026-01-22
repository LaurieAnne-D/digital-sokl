/** @type {import('tailwindcss').Config} */
export default {
    content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                darkBg: '#0B0F19',
                darkSurface: '#151B2B',
                neonCoral: '#FF6B6B',
                neonPurple: '#8B5CF6',
                neonGreen: '#10B981',
                textMain: '#F8FAFC',
                textMuted: '#94A3B8',
            },
            fontFamily: {
                sans: ['Outfit', 'sans-serif'],
                mono: ['Space Grotesk', 'monospace'],
            },
            boxShadow: {
                'neon': '0 0 20px -5px rgba(255, 107, 107, 0.4)',
            },
            animation: {
                'float': 'float 6s ease-in-out infinite',
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-20px)' },
                }
            }
        },
    },
    plugins: [],
}