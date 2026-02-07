import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TotolprojectsComponent } from './totolprojects.component';

describe('TotolprojectsComponent', () => {
  let component: TotolprojectsComponent;
  let fixture: ComponentFixture<TotolprojectsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TotolprojectsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TotolprojectsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
