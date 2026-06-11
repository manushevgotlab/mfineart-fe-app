import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ArtCollection } from '../../models/art-collection';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { RestService } from '../../shared/api/rest.service';
import { DummyData } from '../../shared/dummy-data/dummy-data';

@Injectable({
  providedIn: 'root'
})
export class ArtCollectionService {

  private _artCollections = new BehaviorSubject<ArtCollection[]>([]);
  public artCollections$ = this._artCollections.asObservable();

  constructor(private httpClient: HttpClient,
    private restService: RestService) { }

  getAllCollections(): Observable<ArtCollection[]> {
    // return this.httpClient.get<ArtCollection[]>(RestService.buildCollectionsPath(''));
    return of(DummyData.getDummyCollections());
  }

  getCollectionDetails(collectionId: string): Observable<ArtCollection | undefined> {
    // return this.httpClient.get<ArtCollection>(RestService.buildCollectionsPath(collectionId));
    return of(DummyData.getDummyCollections().find(c => c.id === +collectionId));
  }
}
