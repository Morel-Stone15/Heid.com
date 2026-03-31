document.addEventListener("DOMContentLoaded", () => {
    // 1. Initialize icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    // 2. Setup Theme Switcher
    const themes = [
        { id: 'default', name: 'Original', color: '#e60000' },
        { id: 'dark', name: 'Sombre', color: '#0f172a' },
        { id: 'emerald', name: 'Émeraude', color: '#059669' },
        { id: 'sunset', name: 'Crépuscule', color: '#ea580c' },
    ];

    const currentTheme = localStorage.getItem('app-theme') || 'default';
    document.documentElement.setAttribute('data-theme', currentTheme);

    const themeContainer = document.getElementById('theme-switcher-container');
    if (themeContainer) {
        themes.forEach(t => {
            const btn = document.createElement('button');
            btn.className = 'theme-btn';
            btn.style.backgroundColor = t.color;
            btn.title = t.name;
            btn.onclick = () => {
                document.documentElement.setAttribute('data-theme', t.id);
                localStorage.setItem('app-theme', t.id);
            };
            themeContainer.appendChild(btn);
        });
    }

    // 3. Splash Screen Animation
    const splashScreen = document.getElementById('splash-screen');
    if (splashScreen) {
        const text = "Es ist heiß 🔥";
        const container = splashScreen.querySelector('.splash-text');
        if (container) {
            text.split('').forEach((char, i) => {
                const span = document.createElement('span');
                span.className = 'splash-char';
                span.style.animation = `pianoBounce 0.8s ease-in-out ${i * 0.1}s infinite`;
                span.textContent = char === ' ' ? '\u00A0' : char;
                container.appendChild(span);
            });
        }

        setTimeout(() => {
            splashScreen.style.display = 'none';
        }, 3000);
    }
});
