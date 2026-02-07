import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReviewSpendingComponent } from './review-spending.component';

describe('ReviewSpendingComponent', () => {
  let component: ReviewSpendingComponent;
  let fixture: ComponentFixture<ReviewSpendingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReviewSpendingComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReviewSpendingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
