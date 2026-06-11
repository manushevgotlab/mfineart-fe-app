import { Component } from '@angular/core';
import { FooterComponent } from '../../../shared/footer/footer.component';
import { HeaderComponent } from '../../../shared/header/header.component';
import { EventService } from '../../../services/event/event.service';
import { ActivatedRoute, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { Event } from '../../../models/event';
import { Image } from '../../../models/image';
import { CommonModule } from '@angular/common';
import { ImageViewerComponent } from "../../image-viewer/image-viewer.component";

@Component({
  selector: 'app-event-details',
  standalone: true,
  imports: [HeaderComponent, FooterComponent, CommonModule, RouterLink, RouterLinkActive, ImageViewerComponent],
  templateUrl: './event-details.component.html',
  styleUrl: './event-details.component.scss'
})
export class EventDetailsComponent {
  eventId: string | undefined;
  event: Event | undefined;
  selectedImage: Image | undefined;


  constructor(private eventService: EventService,
    private route: ActivatedRoute) {
  }

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const id = params.get('eventId');
      if (id) {
        this.eventId = id;
        this.loadEventById(id);
      }
    });
  }

  private loadEventById(eventId: string) {
    this.eventService.getEventDetails(eventId)
    .subscribe({
      next: (data) => this.event = data,
      error: (e) => console.error('loadEvents: ', e),
    })
  }

  openImageViewer(image: Image) {
    if (image?.url) {
      this.selectedImage = image;
      document.body.style.overflow = 'hidden';
    }
  }

  closeImageViewer() {
    this.selectedImage = undefined;
    document.body.style.overflow = 'auto';
  }
}
