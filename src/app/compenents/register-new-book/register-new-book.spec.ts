import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegisterNewBook } from './register-new-book';

describe('RegisterNewBook', () => {
  let component: RegisterNewBook;
  let fixture: ComponentFixture<RegisterNewBook>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegisterNewBook]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RegisterNewBook);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
