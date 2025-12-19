import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Sarvices } from './sarvices';

describe('Sarvices', () => {
  let component: Sarvices;
  let fixture: ComponentFixture<Sarvices>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Sarvices]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Sarvices);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
