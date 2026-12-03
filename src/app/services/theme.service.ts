import { Injectable, signal } from '@angular/core';

@Injectable({
    providedIn: 'root'
})
export class ThemeService {
    isDark = signal(false);

    constructor() {
        const savedTheme = localStorage.getItem('theme');
        this.setTheme(savedTheme === 'dark');
    }

    toggleTheme() {
        this.setTheme(!this.isDark());
    }

    setTheme(dark: boolean) {
        this.isDark.set(dark);
        document.documentElement.classList.toggle('dark', dark);

        localStorage.setItem('theme', dark ? 'dark' : 'light');
    }
}