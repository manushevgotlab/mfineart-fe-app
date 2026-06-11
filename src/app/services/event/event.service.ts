import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { RestService } from '../../shared/api/rest.service';
import { Observable, of } from 'rxjs';
import { DummyData } from '../../shared/dummy-data/dummy-data';
import { Event } from '../../models/event';

@Injectable({
  providedIn: 'root'
})
export class EventService {

  constructor(private httpClient: HttpClient,
    private restService: RestService) { }

  getAllEvents(): Observable<Event[]> {
    // return this.httpClient.get<ArtCollection[]>(RestService.buildCollectionsPath(''));
    return of(DummyData.getDummyEvents());
  }

  getEventDetails(eventId: string): Observable<Event | undefined> {
    // return this.httpClient.get<ArtCollection>(RestService.buildCollectionsPath(collectionId));
    return of(DummyData.getDummyEvents().find(e => e.id === +eventId));
  }
}
