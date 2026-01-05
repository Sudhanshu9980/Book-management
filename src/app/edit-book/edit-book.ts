import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
// IMPORTANT: Double-check this path and filename!
// If your service file is named 'BookService.ts', change to '../../service/BookService'
// If your folder is 'services' (plural), change to '../../services/book'
import { BookService } from '../../service/book'; // Path to service
import { Book } from '../../book'; // Path to interface (double-check this path too if Book is not directly in src/app/)

@Component({
  selector: 'app-edit-book',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './edit-book.html',
  styleUrls: ['./edit-book.css']
})
export class EditBook implements OnInit { // Class name matches your route configuration
  book: Book = { id: 0, name: '', author: '', price: '' };
  isLoading = true;

  constructor(
    private route: ActivatedRoute,
    private bookService: BookService, // The error points here if BookService cannot be resolved
    private router: Router
  ) {}

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      const id = +idParam;
      this.bookService.getBookById(id).subscribe({
        next: (data: Book) => {
          this.book = data;
          this.isLoading = false;
        },
        error: (err: any) => {
          console.error('Error loading book:', err);
          this.isLoading = false;
          alert('Failed to load book details. Please try again or check the book ID.');
          this.router.navigate(['/AvailableBook']);
        }
      });
    } else {
      alert('No book ID provided for editing.');
      this.router.navigate(['/AvailableBook']);
    }
  }

  onSave(): void {
    if (this.book && this.book.id !== 0) {
      this.bookService.updateBook(this.book.id, this.book).subscribe({
        next: () => {
          alert('Book updated successfully!');
          this.router.navigate(['/AvailableBook']);
        },
        error: (err: any) => {
          console.error('Error updating book:', err);
          alert('Failed to update book.');
        }
      });
    } else {
      alert('Cannot save: Book data or ID is missing.');
    }
  }
}
