tailwind.config = {
    theme: {
        extend: {
            colors: {
                ink: '#0a0a0a',
                paper: '#f5f2ec',
                crimson: '#c8102e',
                gold: '#c9a84c',
                ash: '#9b9b9b',
                charcoal: '#1c1c1c',
            },
            fontFamily: {
                sans: ['DM Sans', 'sans-serif'],
                serif: ['Playfair Display', 'serif'],
                mono: ['Space Mono', 'monospace'],
            },
            keyframes: {
                scrollPulse: {
                    '0%, 100%': { opacity: '.4', transform: 'scaleY(1)' },
                    '50%': { opacity: '1', transform: 'scaleY(1.2)' },
                }
            },
            animation: {
                'scroll-pulse': 'scrollPulse 2s infinite',
            }
        }
    }
}