
module.exports = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(240 5.9% 45%)',
        accent: 'hsl(220 89% 56%)',
        bg: 'hsl(210 4% 90%)',
        surface: 'hsl(0 0% 98%)',
        text: 'hsl(210 6% 18%)',
        muted: 'hsl(210 4% 60%)',
        border: 'hsl(210 4% 85%)',
        success: 'hsl(142 71% 45%)',
        warning: 'hsl(38 92% 50%)',
        error: 'hsl(0 84% 60%)',
      },
      spacing: {
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
        '2xl': '48px',
      },
      borderRadius: {
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
        'xl': '16px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(0, 0%, 0%, 0.05)',
        'hover': '0 8px 24px hsla(0, 0%, 0%, 0.1)',
        'glow': '0 0 20px hsla(220, 89%, 56%, 0.3)',
      },
      animation: {
        'fade-in': 'fadeIn 200ms ease-in-out',
        'slide-up': 'slideUp 200ms ease-in-out',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      typography: {
        display: ['text-3xl', 'font-bold'],
        body: ['text-lg', 'font-normal'],
      },
    },
  },
  plugins: [],
}
