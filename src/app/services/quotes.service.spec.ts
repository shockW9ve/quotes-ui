import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { QuotesService } from '../services/quotes.service';

describe('QuotesService', () => {
  let service: QuotesService, http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [HttpClientTestingModule] });
    service = TestBed.inject(QuotesService);
    http = TestBed.inject(HttpTestingController);
  });

  it('list() calls /api/quotes', () => {
    service.list().subscribe();
    const req = http.expectOne('/api/quotes');
    expect(req.request.method).toBe('GET');
    req.flush([]);
  });
});
