import { Injectable } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

@Injectable({ providedIn: 'root' })
export class LanguageService {
  availableLangs = [
    { code: 'es', label: '🇪🇸' },
    { code: 'en', label: '🇬🇧' },
    { code: 'de', label: '🇩🇪' }
  ];

  currentLang = 'es';

  constructor(private translate: TranslateService) {
    const saved = localStorage.getItem('lang') || 'es';
    this.currentLang = saved;
    translate.addLangs(this.availableLangs.map(l => l.code));
    translate.setDefaultLang(saved);
    translate.use(saved);
  }

  switchLanguage(lang: string) {
    this.currentLang = lang;
    this.translate.use(lang);
    localStorage.setItem('lang', lang);
  }
}
