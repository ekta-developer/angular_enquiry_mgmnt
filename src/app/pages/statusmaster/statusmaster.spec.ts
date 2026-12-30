import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Statusmaster } from './statusmaster';

describe('Statusmaster', () => {
  let component: Statusmaster;
  let fixture: ComponentFixture<Statusmaster>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Statusmaster],
    }).compileComponents();

    fixture = TestBed.createComponent(Statusmaster);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
