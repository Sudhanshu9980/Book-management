import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BookService } from '../../service/book';
import { Book } from '../../book';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register-new-book',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './register-new-book.html',
  styleUrls: ['./register-new-book.css']
})
export class RegisterNewBook {
  book: Book = { id: 0, name: '', author: '', price: '' };

  constructor(private bookService: BookService, private router: Router) { }

  onSubmit(): void {
    this.bookService.addBook(this.book).subscribe({
      next: (response) => {
        console.log('Book registered successfully:', response);
        this.router.navigate(['/AvailableBook']);
      },
      error: (err) => {
        console.error('Error registering book:', err);
        alert('Failed to register book. Please try again.');
      }
    });
  }
}
