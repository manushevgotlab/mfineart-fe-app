import { BehaviorSubject } from 'rxjs';
import { Injectable } from '@angular/core';

export enum Language {
    EN = 'EN',
    BG = 'BG'
}

@Injectable({
    providedIn: 'root'
  })
export class ApplicationStore {

    private languageSubject$$ = new BehaviorSubject<Language>(Language.EN);
    currentLanguage$ = this.languageSubject$$.asObservable();

  setLanguage(lang: Language) {
    this.languageSubject$$.next(lang);
    localStorage.setItem('language', lang);
  }

  loadLanguage() {
    if(typeof localStorage !== 'undefined') {
        const savedLanguage = localStorage.getItem('language') as Language | null;

    if (savedLanguage) {
      this.languageSubject$$.next(savedLanguage);
    }
    }
    
  }
}