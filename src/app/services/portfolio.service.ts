import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../environments/environment';

export interface ImportResult {
  totalRows: number;
  successRows: number;
  errorRows: number;
  errors: string[];
}

export interface PortfolioPosition {
  ticker: string;
  assetName: string;
  positionDate: string;
  quantity: number;
  currentPrice: number;
  quotaValue: number;
  quotaQuantity: number;
  marketValue: number;
  grossReturn: number;
  cumulativeGrossReturn: number;
  returnPct: number;
}

export interface PortfolioSummary {
  summaryDate: string;
  totalMarketValue: number;
  totalQuotaValue: number;
  totalQuotaQuantity: number;
  dailyGrossReturn: number;
  cumulativeGrossReturn: number;
  returnPct: number;
  positions: PortfolioPosition[];
}

export interface Asset {
  id: number;
  ticker: string;
  name: string;
  assetType: string;
}

@Injectable({
  providedIn: 'root'
})
export class PortfolioService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  // Import endpoints
  importMovements(file: File): Observable<ImportResult> {
    const formData = new FormData();
    formData.append('file', file);
    return this.http.post<ImportResult>(`${this.apiUrl}/import/movements`, formData);
  }

  importEvents(file: File): Observable<ImportResult> {
    const formData = new FormData();
    formData.append('file', file);
    return this.http.post<ImportResult>(`${this.apiUrl}/import/events`, formData);
  }

  // Portfolio endpoints
  getPortfolioSummary(): Observable<PortfolioSummary> {
    return this.http.get<PortfolioSummary>(`${this.apiUrl}/portfolio/summary`);
  }

  getPortfolioHistory(): Observable<PortfolioSummary[]> {
    return this.http.get<PortfolioSummary[]>(`${this.apiUrl}/portfolio/history`);
  }

  getLatestPositions(): Observable<PortfolioPosition[]> {
    return this.http.get<PortfolioPosition[]>(`${this.apiUrl}/portfolio/positions`);
  }

  getAssetHistory(ticker: string): Observable<PortfolioPosition[]> {
    return this.http.get<PortfolioPosition[]>(`${this.apiUrl}/portfolio/positions/${ticker}`);
  }

  recalculatePortfolio(): Observable<string> {
    return this.http.post(`${this.apiUrl}/portfolio/recalculate`, null, { responseType: 'text' });
  }

  // Asset endpoints
  getAssets(): Observable<Asset[]> {
    return this.http.get<Asset[]>(`${this.apiUrl}/assets`);
  }

  // Price endpoints
  fetchMissingPrices(): Observable<string> {
    return this.http.post(`${this.apiUrl}/prices/fetch`, null, { responseType: 'text' });
  }
}
