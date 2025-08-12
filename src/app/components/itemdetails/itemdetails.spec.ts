import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Itemdetails } from './itemdetails';

describe('Itemdetails', () => {
  let component: Itemdetails;
  let fixture: ComponentFixture<Itemdetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Itemdetails]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Itemdetails);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
