import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PatientFile } from './patient-file';

describe('PatientFile', () => {
  let component: PatientFile;
  let fixture: ComponentFixture<PatientFile>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PatientFile],
    }).compileComponents();

    fixture = TestBed.createComponent(PatientFile);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
