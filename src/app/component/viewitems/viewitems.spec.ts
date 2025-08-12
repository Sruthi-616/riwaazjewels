import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Viewitems } from './viewitems';

describe('Viewitems', () => {
  let component: Viewitems;
  let fixture: ComponentFixture<Viewitems>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Viewitems]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Viewitems);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
