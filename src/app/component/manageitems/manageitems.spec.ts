import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Manageitems } from './manageitems';

describe('Manageitems', () => {
  let component: Manageitems;
  let fixture: ComponentFixture<Manageitems>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Manageitems]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Manageitems);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
