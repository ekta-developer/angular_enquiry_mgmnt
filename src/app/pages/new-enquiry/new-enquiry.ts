import { Component, inject, OnInit, signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import { HttpClient } from '@angular/common/http';
import { Enquiry } from '../../services/enquiry';
import type { ICategory } from '../../model/category.model';
import { Status } from '../../services/status';
import type { statusModel } from '../../model/status.model';
@Component({
  imports: [FormField],
  selector: 'app-new-enquiry',
  styleUrl: './new-enquiry.css',
  templateUrl: './new-enquiry.html',
})
export class NewEnquiry implements OnInit {
  private readonly apiUrl = 'https://api.freeprojectapi.com/api/Enquiry';
  private readonly http = inject(HttpClient);

  categories = signal<ICategory[]>([]);
  statuses = signal<statusModel[]>([]);
  categoryLoadError = signal('');
  statusLoadError = signal('');
  categoriesLoaded = signal(false);
  statusesLoaded = signal(false);

  newEnquiry = signal({
    enquiryId: 0,
    customerName: '',
    customerEmail: '',
    customerPhone: '',
    message: '',
    categoryId: '',
    statusId: '',
    enquiryType: '',
    isConverted: false,
    enquiryDate: new Date(),
    followUpDate: new Date(),
    feedback: '',
  });

enquiryForm = form(this.newEnquiry);

enqService =inject(Enquiry);
statusService = inject(Status);

ngOnInit(): void {
  this.http.get<{ data?: ICategory[] }>(`${this.apiUrl}/get-categories`).subscribe({
    next: (res) => {
      this.categories.set((res.data ?? []).filter((category) => category.isActive));
      this.categoriesLoaded.set(true);
    },
    error: () => {
      this.categoryLoadError.set('Unable to load categories. Please try again.');
      this.categoriesLoaded.set(true);
    },
  });

  this.statusService.getAllStatus().subscribe({
    next: (res) => {
      this.statuses.set(
        Array.isArray(res.data) ? res.data.filter((status: statusModel) => status.isActive) : [],
      );
      this.statusesLoaded.set(true);
    },
    error: () => {
      this.statusLoadError.set('Unable to load statuses. Please try again.');
      this.statusesLoaded.set(true);
    },
  });
}

onSaveEnquiry(): void {
  const formValue = this.enquiryForm().value();
  const categoryId = Number(formValue.categoryId);
  const statusId = Number(formValue.statusId);

  if (!Number.isInteger(categoryId) || categoryId <= 0) {
    alert('Select an active category before creating the enquiry.');
    return;
  }

  if (!Number.isInteger(statusId) || statusId <= 0) {
    alert('Select an active status before creating the enquiry.');
    return;
  }

  if (!formValue.customerName.trim()) {
    alert('Enter the customer name before creating the enquiry.');
    return;
  }

  const enquiryPayload = { ...formValue, categoryId, statusId };
  this.enqService.saveNewEnquiry(enquiryPayload).subscribe({
    next: (res) => {
      if (res.result) {
        alert('Enquiry submitted successfully.');
      } else {
        const details = Array.isArray(res.error) ? res.error.join('\n') : '';
        alert([res.message, details].filter(Boolean).join('\n') || 'Unable to save the enquiry. Please try again.');
      }
    },
    error: (error) => {
      const serverMessage = error.error?.message;
      const details = Array.isArray(error.error?.error) ? error.error.error.join('\n') : '';
      alert([serverMessage, details].filter(Boolean).join('\n') || 'Unable to save the enquiry. Please try again.');
    }
  });
}

}
