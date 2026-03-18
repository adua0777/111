@import "tailwindcss";

@theme {
  --color-primary: #a855f7; /* Purple 500 */
  --color-secondary: #d8b4fe; /* Purple 300 */
  --color-dark-bg: #0f172a; /* Slate 900 */
  --color-dark-card: #1e293b; /* Slate 800 */
  
  --font-sans: "Inter", ui-sans-serif, system-ui, sans-serif;
}

@layer base {
  body {
    @apply bg-dark-bg text-slate-100 font-sans;
  }
}

.glass-card {
  @apply bg-dark-card/80 backdrop-blur-md border border-white/10 shadow-xl rounded-2xl;
}

.purple-gradient {
  background: linear-gradient(135deg, #6b21a8 0%, #a855f7 100%);
}

.dark-gradient {
  background: linear-gradient(180deg, #0f172a 0%, #1e293b 100%);
}

/* Custom scrollbar for dark theme */
::-webkit-scrollbar {
  width: 8px;
}
::-webkit-scrollbar-track {
  @apply bg-dark-bg;
}
::-webkit-scrollbar-thumb {
  @apply bg-slate-700 rounded-full hover:bg-primary/50;
}
