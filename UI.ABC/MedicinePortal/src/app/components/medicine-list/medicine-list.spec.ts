import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MedicineListComponent } from './medicine-list';

describe('MedicineList', () => {
  let component: MedicineListComponent;
  let fixture: ComponentFixture<MedicineListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MedicineListComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MedicineListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
