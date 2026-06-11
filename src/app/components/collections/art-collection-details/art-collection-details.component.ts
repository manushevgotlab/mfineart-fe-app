import { Component, Inject, PLATFORM_ID, inject } from '@angular/core';
import { FooterComponent } from '../../../shared/footer/footer.component';
import { HeaderComponent } from '../../../shared/header/header.component';
import { ArtCollectionService } from '../../../services/art-collection/art-collection.service';
import { PaintingService } from '../../../services/painting/painting.service';
import { HttpClientModule } from '@angular/common/http';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { ActivatedRoute, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { ArtCollection } from '../../../models/art-collection';
import { Painting } from '../../../models/painting';
import { PaintingDetailsComponent } from "../../painting-details/painting-details.component";
import { MatButtonModule } from '@angular/material/button';
import { ImageViewerComponent } from "../../image-viewer/image-viewer.component";

@Component({
  selector: 'app-art-collection-details',
  standalone: true,
  imports: [HeaderComponent, FooterComponent, HttpClientModule, CommonModule,
    RouterLink, RouterLinkActive, PaintingDetailsComponent, MatButtonModule, ImageViewerComponent],
  templateUrl: './art-collection-details.component.html',
  styleUrl: './art-collection-details.component.scss'
})
export class ArtCollectionDetailsComponent {

  collectionId: string | undefined;
  artCollection: ArtCollection | undefined;
  paintings: Painting[] = [];
  selectedPainting: Painting | undefined = undefined;

  constructor(private artCollectionService: ArtCollectionService,
    private paintingService: PaintingService,
    private route: ActivatedRoute) {
  }

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const id = params.get('collectionId');
      if (id) {
        this.collectionId = id;
        this.loadCollection(this.collectionId);
        this.loadPaintingsForCollection(this.collectionId);
      }
    });
  }

  openImageViewer(painting: Painting) {
    if (painting.image?.url) {
      this.selectedPainting = painting;
      document.body.style.overflow = 'hidden';
    }
  }

  closeImageViewer() {
    this.selectedPainting = undefined;
    document.body.style.overflow = 'auto';
  }

  private loadCollection(id: string) {
    this.artCollectionService.getCollectionDetails(id)
      .subscribe({
        next: (data) => this.artCollection = data,
        error: (e) => console.error('Error loading collection details:', e)
      })
  }

  private loadPaintingsForCollection(id: string) {
    this.paintingService.getPaintingsForCollection(id)
      .subscribe({
        next: (data) => this.paintings = data,
        error: (e) => console.error('Error loading paintings: ', e)
      })
  }

}
