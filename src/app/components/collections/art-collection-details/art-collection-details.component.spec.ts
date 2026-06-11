import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ArtCollectionDetailsComponent } from './art-collection-details.component';

describe('ArtCollectionDetailsComponent', () => {
  let component: ArtCollectionDetailsComponent;
  let fixture: ComponentFixture<ArtCollectionDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ArtCollectionDetailsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ArtCollectionDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
