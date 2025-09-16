import { Component, OnInit } from '@angular/core';
import { Book } from '../books.model';
import { BooksService } from '../books-service';
import { HttpClient } from '@angular/common/http';
import { FormBuilder, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-cadastrar-component',
  standalone: false,
  templateUrl: './cadastrar-component.html',
  styleUrl: './cadastrar-component.css'
})
export class CadastrarComponent implements OnInit {
onSubmit() {
throw new Error('Method not implemented.');
}
  books: Book[] = [];
  FormBookGroup: FormGroup;
  constructor(private formBuilder: FormBuilder, private service: BooksService, private http: HttpClient) {
    this.FormBookGroup = this.formBuilder.group({
      id: [''],
      name: [''],
      description: [''],
      price: [''],
      ano: [''],
      autor: [''],
      editora: ['']
    });
  }

  ngOnInit(): void {
    this.service.getAllBooks().subscribe(
          {
              next: json => this.books = json
          }
      );
  }
  save() {
    this.service.save(this.FormBookGroup.value).subscribe({
      next: json => {
        this.books.push(json);
        this.FormBookGroup.reset();
      }
    });
  }

}
