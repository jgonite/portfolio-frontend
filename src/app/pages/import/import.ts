import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService, ImportResult } from '../../services/portfolio.service';

@Component({
  selector: 'app-import',
  imports: [CommonModule],
  templateUrl: './import.html',
  styleUrl: './import.scss'
})
export class Import {
  movementsFile = signal<File | null>(null);
  eventsFile = signal<File | null>(null);
  movementsResult = signal<ImportResult | null>(null);
  eventsResult = signal<ImportResult | null>(null);
  uploadingMovements = signal(false);
  uploadingEvents = signal(false);
  recalculating = signal(false);

  constructor(private portfolioService: PortfolioService) {}

  onMovementsFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.movementsFile.set(input.files[0]);
    }
  }

  onEventsFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.eventsFile.set(input.files[0]);
    }
  }

  uploadMovements(): void {
    const file = this.movementsFile();
    if (!file) return;

    this.uploadingMovements.set(true);
    this.movementsResult.set(null);

    this.portfolioService.importMovements(file).subscribe({
      next: (result) => {
        this.movementsResult.set(result);
        this.uploadingMovements.set(false);
      },
      error: (err) => {
        this.movementsResult.set({
          totalRows: 0,
          successRows: 0,
          errorRows: 1,
          errors: ['Upload failed: ' + (err.error?.error || err.message)]
        });
        this.uploadingMovements.set(false);
      }
    });
  }

  uploadEvents(): void {
    const file = this.eventsFile();
    if (!file) return;

    this.uploadingEvents.set(true);
    this.eventsResult.set(null);

    this.portfolioService.importEvents(file).subscribe({
      next: (result) => {
        this.eventsResult.set(result);
        this.uploadingEvents.set(false);
      },
      error: (err) => {
        this.eventsResult.set({
          totalRows: 0,
          successRows: 0,
          errorRows: 1,
          errors: ['Upload failed: ' + (err.error?.error || err.message)]
        });
        this.uploadingEvents.set(false);
      }
    });
  }

  recalculate(): void {
    this.recalculating.set(true);
    this.portfolioService.recalculatePortfolio().subscribe({
      next: () => {
        this.recalculating.set(false);
        alert('Portfolio recalculated successfully!');
      },
      error: (err) => {
        this.recalculating.set(false);
        alert('Recalculation failed: ' + (err.error?.error || err.message));
      }
    });
  }
}
