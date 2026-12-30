import { Component, inject, OnInit, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import type { ICategory } from '../../model/category.model';
import { FormsModule } from '@angular/forms';
import { NgClass } from '@angular/common';

@Component({
  imports: [FormsModule, NgClass],
  selector: 'app-category-master',
  styleUrl: './category-master.css',
  templateUrl: './category-master.html',
})
export class CategoryMaster implements OnInit {
  private readonly apiUrl = 'https://api.freeprojectapi.com/api/Enquiry';

  http = inject(HttpClient);
  categoryList = signal<ICategory[]>([]);
  isEditing = false;

  newCategoryObj: ICategory = {
    categoryId: 0,
    categoryName: '',
    isActive: true,
  };

  ngOnInit(): void {
    this.getAllCategory();
  }

  getAllCategory(): void {
    this.http.get(`${this.apiUrl}/get-categories`).subscribe({
      next: (res: any) => {
        this.categoryList.set(res.data);
      },
    });
  }

  onSaveCategory(): void {
    const categoryName = this.newCategoryObj.categoryName.trim();
    if (!categoryName) {
      alert('Enter a category name before saving.');
      return;
    }

    const payload: ICategory = {
      categoryId: 0,
      categoryName,
      isActive: Boolean(this.newCategoryObj.isActive),
    };

    this.http.post(`${this.apiUrl}/create-category`, payload).subscribe({
      next: (res: any) => {
        if (res.result) {
          alert('Category saved successfully');
          this.resetCategoryForm();
          this.getAllCategory();
        } else {
          alert(res.message);
        }
      },
      error: (error) => {
        alert(error.error?.message ?? 'Unable to save the category. Please try again.');
      },
    });
  }

  editCategory(category: ICategory): void {
    this.newCategoryObj = { ...category };
    this.isEditing = true;
  }

  onUpdateCategory(): void {
    const categoryName = this.newCategoryObj.categoryName.trim();
    if (!categoryName) {
      alert('Enter a category name before updating.');
      return;
    }

    const categoryId = Number(this.newCategoryObj.categoryId);
    const payload: ICategory = {
      ...this.newCategoryObj,
      categoryId,
      categoryName,
      isActive: Boolean(this.newCategoryObj.isActive),
    };

    this.http.put(`${this.apiUrl}/update-category/${categoryId}`, payload).subscribe({
      next: (res: any) => {
        if (res.result) {
          const updatedCategory = (res.data ?? payload) as ICategory;
          this.categoryList.update((categories) =>
            categories.map((category) =>
              category.categoryId === categoryId ? updatedCategory : category,
            ),
          );
          alert('Category updated successfully');
          this.resetCategoryForm();
        } else {
          alert(res.message);
        }
      },
      error: (error) => {
        alert(error.error?.message ?? 'Unable to update the category. Please try again.');
      },
    });
  }

  deleteCategory(categoryId: number): void {
    if (!Number.isInteger(categoryId) || categoryId <= 0) {
      alert('Cannot delete this category because its ID is invalid.');
      return;
    }

    if (!confirm('Are you sure you want to delete this category?')) {
      return;
    }

    this.http.delete(`${this.apiUrl}/delete-category/${categoryId}`).subscribe({
      next: (res: any) => {
        if (res.result) {
          alert('Category deleted successfully');
          this.getAllCategory();
        } else {
          const details = Array.isArray(res.error) ? res.error.join('\n') : res.error;
          alert([res.message, details].filter(Boolean).join('\n') || 'The API could not delete this category.');
        }
      },
      error: (error) => {
        const details = error.error?.error;
        const serverMessage = Array.isArray(details) ? details.join('\n') : details;
        alert(serverMessage ?? error.error?.message ?? 'Unable to delete the category. Please try again.');
      },
    });
  }

  resetCategoryForm(): void {
    this.newCategoryObj = {
      categoryId: 0,
      categoryName: '',
      isActive: true,
    };
    this.isEditing = false;
  }
}
