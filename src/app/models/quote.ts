export interface Quote {
  id: string;
  text: string;
  author: string;
  createdAt: string;
}

export interface CreateQuoteRequest {
  text: string;
  author: string;
}
