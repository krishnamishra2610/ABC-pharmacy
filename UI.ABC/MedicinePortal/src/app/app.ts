import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MedicineListComponent } from './components/medicine-list/medicine-list';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MedicineListComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('MedicinePortal');
}
