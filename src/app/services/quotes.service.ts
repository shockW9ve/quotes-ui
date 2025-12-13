import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Quote, CreateQuoteRequest } from '../models/quote';

@Injectable({ providedIn: 'root' })
export class QuotesService {
  private readonly base = '/api';
  /**
   *
   */
  constructor(private http: HttpClient) {}

  list(): Observable<Quote[]> {
    return this.http.get<Quote[]>(`${this.base}/quotes`);
  }

  create(req: CreateQuoteRequest): Observable<Quote> {
    return this.http.post<Quote>(`${this.base}/quotes`, req);
  }
}
