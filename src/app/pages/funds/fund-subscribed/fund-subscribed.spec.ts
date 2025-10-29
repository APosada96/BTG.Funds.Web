import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FundSubscribed } from './fund-subscribed';

describe('FundSubscribed', () => {
  let component: FundSubscribed;
  let fixture: ComponentFixture<FundSubscribed>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FundSubscribed]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FundSubscribed);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
