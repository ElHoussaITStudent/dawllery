import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PictureAddForm } from './picture-add-form';

describe('PictureAddForm', () => {
  let component: PictureAddForm;
  let fixture: ComponentFixture<PictureAddForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PictureAddForm],
    }).compileComponents();

    fixture = TestBed.createComponent(PictureAddForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
