import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BookService } from '../../service/book';
import { Book } from '../../book';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-available-book',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './available-book.html',
  styleUrls: ['./available-book.css']
})
export class AvailableBook implements OnInit {
  books: Book[] = [];

  constructor(
    private bookService: BookService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.loadBooks();
  }

  loadBooks(): void {
    this.bookService.getAllBooks().subscribe({
      next: (data) => {
        this.books = data;
      },
      error: (err) => {
        console.error('Error fetching books:', err);
      }
    });
  }

  editBook(id: number): void {
    this.router.navigate(['/editbook', id]);
  }

  deleteBook(id: number): void {
    if (confirm('Are you sure you want to delete this book?')) {
      this.bookService.deleteBook(id).subscribe({
        next: () => {
          this.loadBooks();
        },
        error: (err) => {
          console.error('Error deleting book:', err);
        }
      });
    }
  }
}
