import { Component, OnInit, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { LibraryService } from '../library-service';
import { Router } from '@angular/router';
import { ToastrService } from '@iqx-limited/ngx-toastr';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login implements  OnInit{
  constructor(
    private fb: FormBuilder,
    private router: Router,
    private libraryser: LibraryService,
    private toastr: ToastrService
  ) {}

  loginForm: FormGroup = new FormGroup({});

logins = signal<any[]>([]);
  ngOnInit(): void {
    this.loginForm = this.fb.group({
  adminName: ['', Validators.required],
  password: ['', Validators.required]
});
  }
  
onSubmit() {

  if (this.loginForm.invalid) {
    this.loginForm.markAllAsTouched();
    this.toastr.warning('Please enter admin name and password');
    return;
  }

  const credential = {
    adminName: this.loginForm.value.adminName,
    password: this.loginForm.value.password
  };

  console.log('Sending login data:', credential);

  this.libraryser.loginLibrary(credential).subscribe({

    next: (response: any) => {
      console.log('Login response:', response);

      if (response?.token) {
        
        sessionStorage.setItem('name', response.adminName);
        sessionStorage.setItem('token', response.token);
      }

      this.toastr.success('Login successful!', 'Welcome Back');

      this.router.navigate(['/librarylist']);
    },

    // error: (error) => {
    //   console.log('Status:', error.status);
    //   console.log('Backend error:', error.error);

    //   this.toastr.error('Invalid login details!', 'Login Failed');
    // }
    error: (error) => {
  console.log('Full error:', error);
  console.log('Status code:', error.status);
  console.log('Error message:', error.message);
  console.log('Backend response:', error.error);

  this.toastr.error(
    'Login failed. Check browser console.',
    'Login Failed'
  );
}
  });
}
}
