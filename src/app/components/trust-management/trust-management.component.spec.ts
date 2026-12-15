import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TrustManagementComponent } from './trust-management.component';

describe('TrustManagementComponent', () => {
  let component: TrustManagementComponent;
  let fixture: ComponentFixture<TrustManagementComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TrustManagementComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TrustManagementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
