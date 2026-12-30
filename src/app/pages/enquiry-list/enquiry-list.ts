import { DatePipe } from '@angular/common';
import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { Enquiry } from '../../services/enquiry';
import type { IEnquiry } from '../../model/enquiry.model';

@Component({
  imports: [DatePipe],
  selector: 'app-enquiry-list',
  styleUrl: './enquiry-list.css',
  templateUrl: './enquiry-list.html',
})
export class EnquiryList implements OnInit {
  private readonly enquiryService = inject(Enquiry);

  enquiries = signal<IEnquiry[]>([]);
  isLoading = signal(true);
  loadError = signal('');
  searchTerm = signal('');
  selectedStatus = signal('');

  statuses = computed(() =>
    [...new Set(this.enquiries().map((enquiry) => enquiry.statusName).filter(Boolean))].sort(),
  );

  filteredEnquiries = computed(() => {
    const query = this.searchTerm().trim().toLowerCase();
    const selectedStatus = this.selectedStatus();

    return this.enquiries().filter((enquiry) => {
      const matchesStatus = !selectedStatus || enquiry.statusName === selectedStatus;
      const searchableText = [
        enquiry.enquiryId,
        enquiry.customerName,
        enquiry.customerEmail,
        enquiry.customerPhone,
        enquiry.categoryName,
        enquiry.statusName,
        enquiry.message,
      ]
        .join(' ')
        .toLowerCase();

      return matchesStatus && (!query || searchableText.includes(query));
    });
  });

  newCount = computed(() => this.countByStatus('new'));
  inProgressCount = computed(() => this.countByStatus('progress'));
  resolvedCount = computed(() => this.countByStatus('resolved'));

  ngOnInit(): void {
    this.loadEnquiries();
  }

  loadEnquiries(): void {
    this.isLoading.set(true);
    this.loadError.set('');

    this.enquiryService.getAllEnquiries().subscribe({
      next: (response) => {
        if (response.result && Array.isArray(response.data)) {
          this.enquiries.set(response.data);
        } else {
          this.loadError.set(response.message || 'The enquiry list could not be loaded.');
        }
        this.isLoading.set(false);
      },
      error: (error) => {
        this.loadError.set(
          error.error?.message ?? 'Unable to load enquiries. Please try again.',
        );
        this.isLoading.set(false);
      },
    });
  }

  onSearch(event: Event): void {
    this.searchTerm.set((event.target as HTMLInputElement).value);
  }

  onStatusChange(event: Event): void {
    this.selectedStatus.set((event.target as HTMLSelectElement).value);
  }

  statusBadgeClass(statusName: string): string {
    const status = statusName.toLowerCase();
    if (status.includes('resolved') || status.includes('closed') || status.includes('complete')) {
      return 'text-bg-success';
    }
    if (status.includes('progress') || status.includes('pending')) {
      return 'text-bg-info';
    }
    return 'text-bg-secondary';
  }

  private countByStatus(term: string): number {
    return this.enquiries().filter((enquiry) =>
      enquiry.statusName.toLowerCase().includes(term),
    ).length;
  }
}
