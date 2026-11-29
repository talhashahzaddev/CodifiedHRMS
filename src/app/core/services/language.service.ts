import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export type Lang = 'en' | 'ar';

/**
 * Tracks the active site language (English / Arabic) derived from the URL.
 * Arabic routes live under the /ar prefix and render right-to-left.
 */
@Injectable({ providedIn: 'root' })
export class LanguageService {
  private readonly _lang = new BehaviorSubject<Lang>('en');
  readonly lang$ = this._lang.asObservable();

  get lang(): Lang { return this._lang.value; }
  get isAr(): boolean { return this._lang.value === 'ar'; }

  set(lang: Lang): void {
    if (lang !== this._lang.value) this._lang.next(lang);
  }

  /** Map any URL to its counterpart in the other language. */
  toggleUrl(url: string): string {
    const path = (url.split('?')[0] || '/').replace(/\/$/, '') || '/';
    const enToAr: Record<string, string> = {
      '/': '/ar',
      '/workflows': '/ar/workflows',
      '/pricing': '/ar/plans',
      '/oman-guide': '/ar/oman-guide',
      '/features': '/ar/features',
      '/book-demo': '/ar/demo'
    };
    const arToEn: Record<string, string> = {
      '/ar': '/',
      '/ar/workflows': '/workflows',
      '/ar/plans': '/pricing',
      '/ar/oman-guide': '/oman-guide',
      '/ar/features': '/features',
      '/ar/demo': '/book-demo'
    };
    if (path.startsWith('/ar')) return arToEn[path] ?? '/';
    return enToAr[path] ?? '/ar';
  }
}
