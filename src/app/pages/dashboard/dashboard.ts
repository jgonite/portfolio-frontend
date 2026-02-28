import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PortfolioService, PortfolioSummary, PortfolioPosition } from '../../services/portfolio.service';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class Dashboard implements OnInit {
  summary = signal<PortfolioSummary | null>(null);
  positions = signal<PortfolioPosition[]>([]);
  loading = signal(true);
  error = signal<string | null>(null);

  constructor(private portfolioService: PortfolioService) {}

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.loading.set(true);
    this.error.set(null);

    this.portfolioService.getPortfolioSummary().subscribe({
      next: (summary) => {
        this.summary.set(summary);
        this.positions.set(summary.positions || []);
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set('Failed to load portfolio data. Make sure the backend is running.');
        this.loading.set(false);
        console.error('Error loading portfolio summary:', err);
      }
    });
  }

  formatCurrency(value: number | null | undefined): string {
    if (value == null) return 'R$ 0.00';
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
  }

  formatPercent(value: number | null | undefined): string {
    if (value == null) return '0.00%';
    return value.toFixed(2) + '%';
  }

  getReturnClass(value: number | null | undefined): string {
    if (value == null || value === 0) return '';
    return value > 0 ? 'positive' : 'negative';
  }
}
