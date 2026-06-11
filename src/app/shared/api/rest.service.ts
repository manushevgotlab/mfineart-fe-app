import { Injectable } from '@angular/core';

const BASE_URL = 'mfineart-api.com';
const COLLECTIONS_PATH = '/collections';
const PAINTNIGS_PATH = '/paintings';
const EVENTS_PATH = '/events';
 
@Injectable({
  providedIn: 'root'
})
export class RestService {


  constructor() { }

  static buildCollectionsPath(relativePath: string): string {
    return BASE_URL + COLLECTIONS_PATH + '/' + relativePath;
  }

  static buildPaintingsPath(relativePath: string): string {
    return BASE_URL + PAINTNIGS_PATH + '/' + relativePath;
  }

  static buildEventsPath(relativePath: string): string {
    return BASE_URL + EVENTS_PATH + '/' + relativePath;
  }
}
