import {
    useEffect,
    useState,
    type ReactNode
} from 'react';

import {
    ThemeContext,
    type Theme
} from './ThemeContextDefinition';

interface ThemeProviderProps {
    children: ReactNode;
}

export function ThemeProvider({ children }: ThemeProviderProps) {

    const [theme, setTheme] = useState<Theme>(() => {
        const savedTheme = localStorage.getItem('explora-theme');

        return savedTheme === 'dark' ? 'dark' : 'light';
    });

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('explora-theme', theme);
    }, [theme]);

    function toggleTheme() {
        setTheme((previousTheme) =>
            previousTheme === 'light' ? 'dark' : 'light'
        );
    }

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
}