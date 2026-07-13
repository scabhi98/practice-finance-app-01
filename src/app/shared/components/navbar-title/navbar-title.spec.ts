import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NavbarTitle } from './navbar-title';

describe('NavbarTitle', () => {
  let component: NavbarTitle;
  let fixture: ComponentFixture<NavbarTitle>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NavbarTitle],
    }).compileComponents();

    fixture = TestBed.createComponent(NavbarTitle);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
