import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashboardLandingScreen } from './dashboard-landing-screen';

describe('DashboardLandingScreen', () => {
  let component: DashboardLandingScreen;
  let fixture: ComponentFixture<DashboardLandingScreen>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardLandingScreen],
    }).compileComponents();

    fixture = TestBed.createComponent(DashboardLandingScreen);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
