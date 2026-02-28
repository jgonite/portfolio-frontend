import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PortfolioService, PortfolioPosition } from '../../services/portfolio.service';

@Component({
  selector: 'app-positions',
  imports: [CommonModule, RouterLink],
  templateUrl: './positions.html',
  styleUrl: './positions.scss'
})
export class Positions implements OnInit {
  positions = signal<PortfolioPosition[]>([]);
  loading = signal(true);
  error = signal<string | null>(null);

  constructor(private portfolioService: PortfolioService) {}

  ngOnInit(): void {
    this.loadPositions();
  }

  loadPositions(): void {
    this.loading.set(true);
    this.portfolioService.getLatestPositions().subscribe({
      next: (positions) => {
        this.positions.set(positions);
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set('Failed to load positions.');
        this.loading.set(false);
      }
    });
  }

  getTotalMarketValue(): number {
    return this.positions().reduce((sum, p) => sum + (p.marketValue || 0), 0);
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

  getWeight(marketValue: number | null | undefined): string {
    const total = this.getTotalMarketValue();
    if (!marketValue || total === 0) return '0.00%';
    return ((marketValue / total) * 100).toFixed(2) + '%';
  }
}
