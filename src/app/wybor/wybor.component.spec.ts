import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WyborComponent } from './wybor.component';

describe('WyborComponent', () => {
  let component: WyborComponent;
  let fixture: ComponentFixture<WyborComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WyborComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WyborComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
