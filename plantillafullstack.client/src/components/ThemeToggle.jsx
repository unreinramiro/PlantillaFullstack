import { useEffect, useState } from 'react';

const THEME_KEY = 'theme';

/**
 * Lee el tema inicial.
 * Prioriza lo que el script anti-flash de index.html ya escribio en <html>,
 * asi el icono coincide con la pagina desde el primer render (sin parpadeo).
 */
function getInitialTheme() {
    const fromDom = document.documentElement.dataset.bsTheme;
    if (fromDom === 'dark' || fromDom === 'light') return fromDom;

    const stored = localStorage.getItem(THEME_KEY);
    if (stored === 'dark' || stored === 'light') return stored;

    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function SunIcon() {
    return (
        <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
        >
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
        </svg>
    );
}

function MoonIcon() {
    return (
        <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
        >
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
        </svg>
    );
}

/**
 * Boton para alternar entre modo claro y oscuro.
 * Guarda la eleccion en localStorage (misma clave que el script anti-flash)
 * y aplica data-bs-theme en <html>, que es lo que activa el bloque
 * [data-bs-theme="dark"] de src/css/variables.css.
 */
export default function ThemeToggle({ className = '' }) {
    const [theme, setTheme] = useState(getInitialTheme);
    const isDark = theme === 'dark';

    useEffect(() => {
        document.documentElement.dataset.bsTheme = theme;
        localStorage.setItem(THEME_KEY, theme);
    }, [theme]);

    const label = isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro';

    return (
        <button
            type="button"
            className={`btn btn-outline-secondary btn-sm d-inline-flex align-items-center gap-2 ${className}`.trim()}
            onClick={() => setTheme(isDark ? 'light' : 'dark')}
            aria-label={label}
            aria-pressed={isDark}
            title={label}
        >
            {isDark ? <SunIcon /> : <MoonIcon />}
            <span>{isDark ? 'Claro' : 'Oscuro'}</span>
        </button>
    );
}
