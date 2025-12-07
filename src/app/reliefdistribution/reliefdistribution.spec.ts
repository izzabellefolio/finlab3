import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Reliefdistribution } from './reliefdistribution';

describe('Reliefdistribution', () => {
  let component: Reliefdistribution;
  let fixture: ComponentFixture<Reliefdistribution>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Reliefdistribution]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Reliefdistribution);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
