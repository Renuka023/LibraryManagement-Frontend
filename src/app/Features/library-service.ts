import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class LibraryService {

  apiUrl = 'https://localhost:7107/api/library/books';

  constructor(private http: HttpClient) {}

  getBooks() {
    return this.http.get<any[]>(this.apiUrl);
  }

  getBookById(id: number) {
    return this.http.get(`${this.apiUrl}/${id}`);
  }

  createBook(book: any) {
    return this.http.post(this.apiUrl, book);
  }

  updateBook(id: number, book: any) {
    return this.http.put(`${this.apiUrl}/${id}`, book);
  }

deleteBook(id: number) {
  return this.http.delete(
    `${this.apiUrl}/${id}`,
    { responseType: 'text' }
  );
}

  loginLibrary(credential: any) {
  return this.http.post(
    'https://localhost:7107/api/user/login',
    credential
  );
}
}