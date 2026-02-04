import { bindSmoothLinks } from '../utils/Scroll.js';

export class Navbar {
    init() {
        this.desktopNav = document.querySelector('#desktopNav');
        this.mobileNav = document.querySelector('#mobileNav');
        this.menuToggle = document.querySelector('#menuToggle');
        this.navShell = document.querySelector('#navShell');

        this.updateHeaderState();
        window.addEventListener('scroll', () => this.updateHeaderState(), { passive: true });

        if (this.desktopNav && this.mobileNav) {
            this.setupMobileNav();
        }
    }

    updateHeaderState() {
        if (!this.navShell) return;
        const scrolled = window.scrollY > 12;
        this.navShell.classList.toggle('site-header__shell--scrolled', scrolled);
    }

    setupMobileNav() {
        // Clone desktop nav to mobile
        const navClone = this.desktopNav.cloneNode(true);
        navClone.removeAttribute('id');
        navClone.querySelectorAll('a').forEach((link) => {
            delete link.dataset.smoothBound;
        });
        this.mobileNav.append(navClone);
        bindSmoothLinks(navClone);

        // Mobile nav is now always horizontal/visible (no dropdown).
        this.mobileNav.classList.add('is-active');
        this.mobileNav.removeAttribute('hidden');

        if (this.menuToggle) {
            this.menuToggle.setAttribute('aria-expanded', 'true');
            this.menuToggle.setAttribute('hidden', '');
            this.menuToggle.setAttribute('aria-hidden', 'true');
        }
    }

    getNavEntries() {
        // Exposed for CommandPalette
        if (!this.desktopNav) return [];
        return Array.from(this.desktopNav.querySelectorAll('a[href^="#"]')).map((link) => {
            const clone = link.cloneNode(true);
            clone.querySelectorAll('[aria-hidden="true"]').forEach((node) => node.remove());
            const rawLabel = clone.textContent ? clone.textContent.replace(/\s+/g, ' ').trim() : '';
            return {
                href: link.getAttribute('href') || '',
                label: rawLabel,
            };
        });
    }
}
