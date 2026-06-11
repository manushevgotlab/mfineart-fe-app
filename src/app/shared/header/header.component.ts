import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { ApplicationStore, Language } from '../store/application-store';
import { ArtCollectionService } from '../../services/art-collection/art-collection.service';
import { ArtCollection } from '../../models/art-collection';
import { take } from 'rxjs/operators';
import { HttpClientModule } from '@angular/common/http';

const HEADER_COLLECTIONS_MAX_COUNT = 3;

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, CommonModule, HttpClientModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {

  Language = Language; // Expose the enum to the template
  currentLanguage$ = this.applicationStore.currentLanguage$;

  artCollections: ArtCollection[] = [];


  constructor(private router: Router,
    private applicationStore: ApplicationStore,
    private artCollectionService: ArtCollectionService) {}

  ngOnInit(): void {
    this.getLatestArtCollections();
  }
  
  getLatestArtCollections() {
    this.artCollectionService.getAllCollections()
    .subscribe({
      next: (data) => this.artCollections = data.slice(0, HEADER_COLLECTIONS_MAX_COUNT),
      error: (e) => console.error('getLatestArtCollections: ', e),
      complete: () => console.info('complete') 
    })
  }


setLanguage(lang: Language) {
  this.applicationStore.setLanguage(lang);
}

}
