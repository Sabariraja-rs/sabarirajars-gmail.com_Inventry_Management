import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {
  apiUrl = 'http://localhost:3000/api/products';

  product: any = {};
  products: any[] = [];

  isEdit = false;
  editId: string | null = null;

  constructor(private http: HttpClient) {
    this.loadProducts();
  }

  loadProducts() {
    this.http.get<any[]>(this.apiUrl)
      .subscribe(data => this.products = data);
  }

  submitForm() {
    if (this.isEdit && this.editId) {
      this.http.put(`${this.apiUrl}/${this.editId}`, this.product)
        .subscribe(() => {
          this.resetForm();
          this.loadProducts();
        });
    } else {
      this.http.post(this.apiUrl, this.product)
        .subscribe(() => {
          this.resetForm();
          this.loadProducts();
        });
    }
  }

  editProduct(p: any) {
    this.product = { ...p };
    this.editId = p._id;
    this.isEdit = true;
  }

  deleteProduct(id: string) {
    this.http.delete(`${this.apiUrl}/${id}`)
      .subscribe(() => this.loadProducts());
  }

  resetForm() {
    this.product = {};
    this.isEdit = false;
    this.editId = null;
  }
}