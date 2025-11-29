import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Quote, CreateQuoteRequest } from '../models/quote';

@Injectable({ providedIn: 'root' })
export class quotesService {
  private readonly base = 'api/';
}
