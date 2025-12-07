import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Evacuationcenter } from './evacuationcenter';

describe('Evacuationcenter', () => {
  let component: Evacuationcenter;
  let fixture: ComponentFixture<Evacuationcenter>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Evacuationcenter]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Evacuationcenter);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
