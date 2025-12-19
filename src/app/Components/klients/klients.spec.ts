import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Klients } from './klients';

describe('Klients', () => {
  let component: Klients;
  let fixture: ComponentFixture<Klients>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Klients]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Klients);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
