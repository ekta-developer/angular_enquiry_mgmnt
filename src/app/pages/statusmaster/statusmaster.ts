import { Component, inject, OnInit, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Status } from '../../services/status';
import { API_RESPONSE } from '../../model/common.model';
import { statusModel } from '../../model/status.model';
@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-statusmaster',
  styleUrl: './statusmaster.css',
  templateUrl: './statusmaster.html',
})
export class Statusmaster implements OnInit {
  statusForm!: FormGroup;
  StatusService = inject(Status);
  statusList = signal<statusModel[]>([]);

  constructor() {
    this.initializeForm();
  }

  ngOnInit(): void {
    this.getAllStatus();
  }

  initializeForm() {
    this.statusForm = new FormGroup({
      statusId: new FormControl(0),
      statusName: new FormControl(''),
      isActive: new FormControl(false),
    });
  }

  getAllStatus() {
    this.StatusService.getAllStatus().subscribe({
      next: (res: any) => {
        this.statusList.set(res.data);
      },
    });
  }

  saveStatus() {
    const formValue = this.statusForm.value;
    this.StatusService.createNewStatus(formValue).subscribe({
      next: (res: any) => {
        if (res.result) {
          alert(res.message);
          this.getAllStatus();
        } else {
          alert(res.message);
        }
      },
    });
  }

  onEdit(data: statusModel) {
    this.statusForm.setValue(data);
  }

  updateStatus() {
    const formValue = this.statusForm.value;

    this.StatusService.updateStatus(formValue).subscribe({
      next: (res: API_RESPONSE) => {
        if (res.result) {
          const updatedStatus = (res.data ?? formValue) as statusModel;
          this.statusList.update((statuses) => {
            const statusExists = statuses.some(
              (status) => status.statusId === updatedStatus.statusId,
            );

            return statusExists
              ? statuses.map((status) =>
                  status.statusId === updatedStatus.statusId ? updatedStatus : status,
                )
              : [...statuses, updatedStatus];
          });
          alert(res.message);
          this.resetForm();
        } else {
          alert(res.message);
        }
      },
      error: (error) => {
        console.error(error);
        alert('Unable to update status.');
      },
    });
  }

  deleteStatus(statusId: number) {
    if (!confirm('Are you sure you want to delete this status?')) {
      return;
    }

    this.StatusService.deleteStatus(statusId).subscribe({
      next: (res: API_RESPONSE) => {
        if (res.result) {
          alert(res.message);
          this.getAllStatus();
          this.resetForm();
        } else {
          alert(res.message);
        }
      },
      error: (error) => {
        console.error('Delete Error:', error);
        alert('Unable to delete status.');
      },
    });
  }

  isEditMode = false;

  resetForm() {
    this.statusForm.reset({
      statusId: 0,
      statusName: '',
      isActive: true,
    });

    this.isEditMode = false;
  }
}
