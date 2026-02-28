import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { PortfolioService, PortfolioPosition } from '../../services/portfolio.service';

@Component({
  selector: 'app-asset-detail',
  imports: [CommonModule, RouterLink],
  templateUrl: './asset-detail.html',
  styleUrl: './asset-detail.scss'
})
export class AssetDetail implements OnInit {
  ticker = signal('');
  history = signal<PortfolioPosition[]>([]);
  latestPosition = signal<PortfolioPosition | null>(null);
  loading = signal(true);
  error = signal<string | null>(null);

  constructor(
    private route: ActivatedRoute,
    private portfolioService: PortfolioService
  ) {}

  ngOnInit(): void {
    const ticker = this.route.snapshot.paramMap.get('ticker');
    if (ticker) {
      this.ticker.set(ticker);
      this.loadHistory(ticker);
    }
  }

  loadHistory(ticker: string): void {
    this.loading.set(true);
    this.portfolioService.getAssetHistory(ticker).subscribe({
      next: (history) => {
        this.history.set(history);
        if (history.length > 0) {
          this.latestPosition.set(history[history.length - 1]);
        }
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set('Failed to load asset history.');
        this.loading.set(false);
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

  getRecentHistory(): PortfolioPosition[] {
    const hist = this.history();
    return hist.slice(Math.max(0, hist.length - 30));
  }
}
