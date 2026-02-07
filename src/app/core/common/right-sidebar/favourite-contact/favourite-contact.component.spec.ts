import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FavouriteContactComponent } from './favourite-contact.component';

describe('FavouriteContactComponent', () => {
  let component: FavouriteContactComponent;
  let fixture: ComponentFixture<FavouriteContactComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FavouriteContactComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FavouriteContactComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
