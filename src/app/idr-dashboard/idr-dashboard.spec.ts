import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IdrDashboard } from './idr-dashboard';

describe('IdrDashboard', () => {
  let component: IdrDashboard;
  let fixture: ComponentFixture<IdrDashboard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IdrDashboard],
    }).compileComponents();

    fixture = TestBed.createComponent(IdrDashboard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
