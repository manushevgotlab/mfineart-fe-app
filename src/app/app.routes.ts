import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { PAGE_NAME } from './shared/enums/page-name.enum';
import { ArtCollectionDetailsComponent } from './components/collections/art-collection-details/art-collection-details.component';
import { ArtCollectionsComponent } from './components/collections/art-collections/art-collections.component';
import { PaintingDetailsComponent } from './components/painting-details/painting-details.component';
import { EventsComponent } from './components/events/events/events.component';
import { EventDetailsComponent } from './components/events/event-details/event-details.component';
import { ContactComponent } from './components/contact/contact.component';
import { WelcomeComponent } from './components/welcome/welcome.component';

export const routes: Routes = [
    { 
        path: '', 
        redirectTo: PAGE_NAME.WELCOME, 
        pathMatch: 'full'
    },
    { 
        path: PAGE_NAME.WELCOME, 
        component: WelcomeComponent 
    },
    {
        path: PAGE_NAME.HOME,
        pathMatch: 'full',
        component: HomeComponent 
    },
    {
        path: PAGE_NAME.COLLECTIONS,
        pathMatch: 'full',
        component: ArtCollectionsComponent
    },
    {
        path: PAGE_NAME.COLLECTION_DETAILS, 
        component: ArtCollectionDetailsComponent,
        
    },
    { 
        path: PAGE_NAME.EVENTS, 
        pathMatch: 'full',
        component: EventsComponent,
    },
    {
        path: PAGE_NAME.EVENT_DETAILS,
        component: EventDetailsComponent
    },
    {
        path: PAGE_NAME.CONTACT,
        pathMatch: 'full',
        component: ContactComponent
    },
    { 
        path: '**', 
        redirectTo: PAGE_NAME.HOME 
    } 
]; 
