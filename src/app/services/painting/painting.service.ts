import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { RestService } from '../../shared/api/rest.service';
import { Painting } from '../../models/painting';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { DummyData } from '../../shared/dummy-data/dummy-data';

@Injectable({
  providedIn: 'root'
})
export class PaintingService {

  constructor(private httpClient: HttpClient,
    private restService: RestService) { }

    getPaintingsForCollection(collectionId: string): Observable<Painting[]> {
      // return this.httpClient.get<ArtCollection>(RestService.buildCollectionsPath(collectionId));
      return of(DummyData.getDummyPaintings());
    }
}
