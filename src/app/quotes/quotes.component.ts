import { Component, OnInit } from '@angular/core';
import { QuotesService } from '../services/quotes.service';
import { Quote } from '../models/quote';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-quotes',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './quotes.component.html',
  styleUrl: './quotes.component.scss',
})
export class QuotesComponent implements OnInit {
  quotes: Quote[] = [];
  text: string = '';
  author: string = '';

  /**
   *
   */
  constructor(private service: QuotesService) {}

  ngOnInit(): void {
    this.refresh();
  }

  refresh() {
    this.service.list().subscribe((qt) => (this.quotes = qt));
  }

  add() {
    if (!this.text.trim() || !this.author.trim()) {
      return;
    }

    this.service.create({ text: this.text.trim(), author: this.author.trim() }).subscribe((_) => {
      this.text = '';
      this.author = '';
      this.refresh();
    });
  }
}
