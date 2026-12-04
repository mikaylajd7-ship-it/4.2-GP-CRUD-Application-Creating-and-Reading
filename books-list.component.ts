import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CrudService } from './../../service/crud.service';
import { Book } from './../../service/Book';

@Component({
  selector: 'app-books-list',
  templateUrl: './books-list.component.html',
  styleUrls: ['./books-list.component.css']
})
export class BooksListComponent implements OnInit {
  Books: Book[] = [];
  isLoading = true;
  errorMessage = '';
  showAddedMessage = false;

  constructor(private crudService: CrudService, private route: ActivatedRoute) { }

  ngOnInit(): void {
    this.showAddedMessage = this.route.snapshot.queryParamMap.get('added') === 'true';
    this.loadBooks();
  }

  loadBooks(): void {
    this.isLoading = true;
    this.crudService.GetBooks().subscribe({
      next: (res: Book[]) => { this.Books = res; this.isLoading = false; },
      error: (error: Error) => {
        this.errorMessage = error.message || 'Unable to load books.';
        this.isLoading = false;
      }
    });
  }
}
