import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PictureGallery } from './picture-gallery';

describe('PictureGallery', () => {
  let component: PictureGallery;
  let fixture: ComponentFixture<PictureGallery>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PictureGallery],
    }).compileComponents();

    fixture = TestBed.createComponent(PictureGallery);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
