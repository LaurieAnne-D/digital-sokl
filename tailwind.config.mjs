/** @type {import('tailwindcss').Config} */
export default {
    content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
    theme: {
        extend: {
            colors: {
                paper: '#F2F0E9',      // Fond Sable
                ink: '#1A1A1A',        // Noir Charbon
                acid: '#CCFF00',       // Vert Acide
                terracotta: '#E05D3A'  // Accent
            },
            fontFamily: {
                serif: ['DM Serif Display', 'serif'],
                mono: ['JetBrains Mono', 'monospace'],
            },
            backgroundImage: {
                'grid-pattern': "linear-gradient(to right, rgba(26,26,26,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(26,26,26,0.05) 1px, transparent 1px)"
            },
            animation: {
                'float-1': 'float1 6s ease-in-out infinite',
                'float-2': 'float2 7s ease-in-out infinite',
                'float-3': 'float3 5s ease-in-out infinite',
                'assemble': 'assemble 4s cubic-bezier(0.16, 1, 0.3, 1) infinite',
            },
            keyframes: {
                float1: { '0%, 100%': { transform: 'translateY(0) rotate(0deg)' }, '50%': { transform: 'translateY(-10px) rotate(2deg)' } },
                float2: { '0%, 100%': { transform: 'translateY(0) rotate(0deg)' }, '50%': { transform: 'translateY(10px) rotate(-2deg)' } },
                float3: { '0%, 100%': { transform: 'translateY(0) rotate(0deg)' }, '50%': { transform: 'translateY(-5px) rotate(1deg)' } },
                assemble: {
                    '0%': { transform: 'translate(var(--tx), var(--ty)) rotate(var(--r))', opacity: '0' },
                    '10%': { opacity: '1' },
                    '40%, 80%': { transform: 'translate(0, 0) rotate(0)', opacity: '1' }, // Stay in place
                    '100%': { transform: 'translate(0, 0) rotate(0)', opacity: '1' } // Loop handles reset
                }
            }
        }
    },
    plugins: [require('@tailwindcss/typography')],
}