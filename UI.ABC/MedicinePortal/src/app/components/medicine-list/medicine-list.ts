import { ChangeDetectorRef, Component, OnInit, NgZone } from '@angular/core';
import { Medicine } from '../../models/medicine.model';
import { MedicineService } from '../../services/medicine';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-medicine-list',
  imports: [CommonModule, FormsModule],
  templateUrl: './medicine-list.component.html',
  styleUrls: ['./medicine-list.component.css'],
})
export class MedicineListComponent implements OnInit {
  medicines: Medicine[] = [];
  filteredMedicines: Medicine[] = [];
  searchText: string = '';

  constructor(
    private medicineService: MedicineService,
    private cdr: ChangeDetectorRef,
    private zone: NgZone
  ) {}

  ngOnInit(): void {
    this.medicineService.getAllMedicines().subscribe((data) => {
      this.zone.run(() => {
        this.medicines = data;
        this.filteredMedicines = data;
        this.cdr.detectChanges();
      });
    });
  }

onSearch() {
    if (!this.searchText.trim()) {
      this.filteredMedicines = [...this.medicines];
      this.cdr.detectChanges();
      return;
    }
    
    this.medicineService.getMedicineByName(this.searchText).subscribe({
      next: (data) => {
        
        this.zone.run(() => {
          const result = Array.isArray(data) ? data : data ? [data] : [];
          this.filteredMedicines = [...result];
          this.cdr.detectChanges();
        });
      },
      error: (err) => {
        console.error('Error from service:', err);
      },
    });
  }

  clearSearch() {
    this.searchText = '';
    this.onSearch();
  }
  
  getRowClass(medicine: Medicine) {
    const expiryDate = new Date(medicine.expiryDate);
    const today = new Date();
    const diffTime = expiryDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays < 30) return 'expired-soon';
    if (medicine.quantity < 10) return 'low-stock';
    return '';
  }
}