import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import type { API_RESPONSE } from '../model/common.model';
import type { IEnquiry } from '../model/enquiry.model';

@Injectable({ providedIn: 'root' })
export class Enquiry {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'https://api.freeprojectapi.com/api/Enquiry';

  saveNewEnquiry(data: unknown) {
    return this.http.post<{ result: boolean; message?: string; error?: string[] }>(
      `${this.apiUrl}/create-enquiry`,
      data,
    );
  }

  getAllEnquiries(): Observable<API_RESPONSE<IEnquiry[]>> {
    return this.http.get<API_RESPONSE<IEnquiry[]>>(`${this.apiUrl}/get-enquiries`);
  }

  getAllCategory() {
    return this.http.get(`${this.apiUrl}/get-categories`);
  }
}
