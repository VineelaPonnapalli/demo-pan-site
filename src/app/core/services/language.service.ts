import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { PLATFORM_ID, computed, effect, inject, Injectable, signal } from '@angular/core';
import { PORTAL_TRANSLATIONS, PortalTranslationBundle } from '../i18n/portal-translations';

export type PortalLanguage = 'en' | 'hi';

const STORAGE_KEY = 'pan-portal-language';

@Injectable({ providedIn: 'root' })
export class LanguageService {
  private readonly document = inject(DOCUMENT);
  private readonly platformId = inject(PLATFORM_ID);

  readonly currentLanguage = signal<PortalLanguage>(this.readStoredLanguage());

  readonly translations = computed<PortalTranslationBundle>(
    () => PORTAL_TRANSLATIONS[this.currentLanguage()],
  );

  /** Label for the language to switch to (not the active language). */
  readonly toggleLabel = computed(() =>
    this.currentLanguage() === 'en' ? 'हिंदी' : 'English',
  );

  readonly activeLanguageLabel = computed(() =>
    this.currentLanguage() === 'en' ? 'English' : 'हिंदी',
  );

  constructor() {
    effect(() => {
      const lang = this.currentLanguage();
      this.applyLanguage(lang);
    });
  }

  toggle(): void {
    this.currentLanguage.update((lang) => (lang === 'en' ? 'hi' : 'en'));
  }

  private applyLanguage(lang: PortalLanguage): void {
    if (this.document?.documentElement) {
      this.document.documentElement.lang = lang;
    }

    if (isPlatformBrowser(this.platformId)) {
      try {
        localStorage.setItem(STORAGE_KEY, lang);
      } catch {
        // Private browsing or storage disabled
      }
    }
  }

  private readStoredLanguage(): PortalLanguage {
    if (!isPlatformBrowser(this.platformId)) {
      return 'en';
    }
    try {
      return localStorage.getItem(STORAGE_KEY) === 'hi' ? 'hi' : 'en';
    } catch {
      return 'en';
    }
  }
}
