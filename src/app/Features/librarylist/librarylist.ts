
import { Component, OnInit, signal } from '@angular/core';
import { LibraryService } from '../library-service';
import { Router, RouterLink } from '@angular/router';
import { ToastrService } from '@iqx-limited/ngx-toastr';
import { DatePipe } from '@angular/common';

@Component({
  imports: [RouterLink, DatePipe],
  selector: 'app-librarylist',
  styleUrl: './librarylist.css',
  templateUrl: './librarylist.html',
})
export class Librarylist implements OnInit {

  constructor(
    private libraryser: LibraryService,
    private router: Router,
    private toastr: ToastrService
  ) {}

  books = signal<any[]>([]);

  ngOnInit(): void {
    this.getBooks();
  }

  // Get all book records
getBooks() {
  this.libraryser.getBooks().subscribe({
    next: (response) => {
      this.books.set(response);
    },
    error: (error) => {
      console.log('Fetch error:', error);
      // this.toastr.error('Unable to fetch book details');
    }
  });
}

  goToLibraryForm() {
    this.router.navigate(['/libraryform']);
  }
goToLoginForm() {
  sessionStorage.removeItem('token');
  this.router.navigate(['/login']);
}
  // Edit book
  onEdit(id: number) {
    this.router.navigate(['/libraryform', id]);
  }

  // Delete book
onDelete(id: number) {

  if (confirm('Are you sure you want to delete this book?')) {

    this.libraryser.deleteBook(id).subscribe({

      next: () => {

        this.books.update(list =>
          list.filter(book => book.id !== id)
        );

        this.toastr.success(
          'Deleted successfully',
          'Success'
        );

      },

      error: (error) => {
        console.log('Delete error:', error);
        this.toastr.error('Unable to delete book');
      }

    });
  }
}
}

  

