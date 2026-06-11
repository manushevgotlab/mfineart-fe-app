import { Component } from '@angular/core';
import { FooterComponent } from '../../../shared/footer/footer.component';
import { HeaderComponent } from '../../../shared/header/header.component';
import { EventService } from '../../../services/event/event.service';
import { Event } from '../../../models/event';
import { HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-events',
  standalone: true,
  imports: [HeaderComponent, FooterComponent, HttpClientModule, CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './events.component.html',
  styleUrl: './events.component.scss'
})
export class EventsComponent {

  events: Event[] = [];

  constructor(private eventService: EventService) {
  }

  ngOnInit(): void {
    this.loadEvents();
  }

  private loadEvents() {
    this.eventService.getAllEvents()
    .subscribe({
      next: (data) => this.events = data,
      error: (e) => console.error('loadEvents: ', e),
    })
  }
}
