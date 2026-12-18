import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BrandListing } from './brand-listing';

describe('BrandListing', () => {
  let component: BrandListing;
  let fixture: ComponentFixture<BrandListing>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BrandListing],
    }).compileComponents();

    fixture = TestBed.createComponent(BrandListing);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
