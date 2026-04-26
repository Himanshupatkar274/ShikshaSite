import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SchoolLandingComponent } from './school-landing.component';

describe('SchoolLandingComponent', () => {
  let component: SchoolLandingComponent;
  let fixture: ComponentFixture<SchoolLandingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SchoolLandingComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(SchoolLandingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
