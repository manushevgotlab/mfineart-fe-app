import { Component } from '@angular/core';
import { FooterComponent } from '../../../shared/footer/footer.component';
import { HeaderComponent } from '../../../shared/header/header.component';
import { ArtCollectionService } from '../../../services/art-collection/art-collection.service';
import { ArtCollection } from '../../../models/art-collection';
import { error } from 'console';
import { HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-art-collections',
  standalone: true,
  imports: [HeaderComponent, FooterComponent, HttpClientModule, CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './art-collections.component.html',
  styleUrl: './art-collections.component.scss'
})
export class ArtCollectionsComponent {

  artCollections: ArtCollection[] = [];

  constructor(private artCollectionService: ArtCollectionService) {
  }

  ngOnInit(): void {
    this.loadArtCollections();
  }

  private loadArtCollections() {
    this.artCollectionService.getAllCollections()
    .subscribe({
      next: (data) => this.artCollections = data,
      error: (e) => console.error('loadArtCollections: ', e),
      complete: () => console.info('complete') 
    })
  }

}
