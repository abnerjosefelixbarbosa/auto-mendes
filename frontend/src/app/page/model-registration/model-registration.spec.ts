import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ModelRegistration } from './model-registration';

describe('ModelRegistration', () => {
  let component: ModelRegistration;
  let fixture: ComponentFixture<ModelRegistration>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ModelRegistration],
    }).compileComponents();

    fixture = TestBed.createComponent(ModelRegistration);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
