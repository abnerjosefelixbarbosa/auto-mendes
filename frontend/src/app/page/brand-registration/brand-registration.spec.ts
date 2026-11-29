import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BrandRegistration } from './brand-registration';

describe('BrandRegistration', () => {
  let component: BrandRegistration;
  let fixture: ComponentFixture<BrandRegistration>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BrandRegistration],
    }).compileComponents();

    fixture = TestBed.createComponent(BrandRegistration);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
