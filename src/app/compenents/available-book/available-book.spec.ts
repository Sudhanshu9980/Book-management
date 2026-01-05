import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AvailableBook } from './available-book';

describe('AvailableBook', () => {
  let component: AvailableBook;
  let fixture: ComponentFixture<AvailableBook>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AvailableBook]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AvailableBook);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
