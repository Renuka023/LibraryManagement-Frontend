
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { LibraryService } from '../library-service';
import { ToastrService } from '@iqx-limited/ngx-toastr';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-libraryform',
  styleUrl: './libraryform.css',
  templateUrl: './libraryform.html',
})
export class Libraryform implements OnInit {

  bookForm: FormGroup = new FormGroup({});

  departments: string[] = [];

  constructor(
    private fb: FormBuilder,
    private libraryser: LibraryService,
    private route: ActivatedRoute,
    private router: Router,
    private toastr: ToastrService
  ) {

    this.bookForm = this.fb.group({

      id: [0],
      studentName: ['', Validators.required],
      studentId: ['', Validators.required],
      department: ['', Validators.required],
      gender: ['', Validators.required],
      bookName: ['', Validators.required],
      bookId: ['', Validators.required],
      phoneNumber: ['', Validators.required],
      bookIssuedOn: ['', Validators.required],
      dueDate: ['', Validators.required],
      issuedBy: ['', Validators.required]

    });

  }

  ngOnInit(): void {

    const id = this.route.snapshot.paramMap.get('id');

    if (id) {

      this.libraryser.getBookById(+id).subscribe({

        next: (book: any) => {

          console.log('Fetched book:', book);

          this.bookForm.patchValue(book);

          // Restore selected departments while editing
          this.departments = book.department
            ? book.department.split(',').map((dept: string) => dept.trim())
            : [];

        },

        error: (error) => {
          console.log('Error fetching book:', error);
          this.toastr.error('Unable to fetch book details');
        }

      });

    }

  }

  onDepartmentChange(event: Event) {

  const checkbox = event.target as HTMLInputElement;

  this.bookForm.patchValue({
    department: checkbox.checked ? checkbox.value : ''
  });

}

  onSubmit() {

    if (this.bookForm.invalid) {
      this.bookForm.markAllAsTouched();
      this.toastr.warning('Please fill all required fields');
      return;
    }

    const id = this.route.snapshot.paramMap.get('id');

    const bookData = this.bookForm.value;

    if (id) {

      this.libraryser.updateBook(+id, bookData)
        .subscribe({

          next: () => {
            this.toastr.success('Book updated successfully');
            this.router.navigate(['/librarylist']);
          },

          error: (error) => {
            console.log(error);
            this.toastr.error('Unable to update book');
          }

        });

    } else {

      this.libraryser.createBook(bookData)
        .subscribe({

          next: () => {
            this.toastr.success('Book issued successfully');
            this.router.navigate(['/librarylist']);
          },

          error: (error) => {
            console.log(error);
            this.toastr.error('Unable to issue book');
          }

        });

    }

  }

}
