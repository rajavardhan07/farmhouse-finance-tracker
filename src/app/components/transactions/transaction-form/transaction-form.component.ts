import { Component, OnInit } from '@angular/core';
import {
  ReactiveFormsModule,
  FormBuilder,
  Validators,
  FormGroup,
} from '@angular/forms';
import { TransactionService } from '../../../services/api/transaction.service';
import { PropertyStateService } from '../../../services/state/property-state.service';
import { Transaction } from '../../../models/transaction.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-transaction-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './transaction-form.component.html',
  styleUrl: './transaction-form.component.css',
})
export class TransactionFormComponent implements OnInit {
  propertyId = 1;
  editingId: number | null = null;
  form: FormGroup;

  constructor(
    private fb: FormBuilder,
    private txnService: TransactionService,
    private state: PropertyStateService,
  ) {
    this.form = this.fb.group({
      type: ['income', Validators.required],
      category: ['', [Validators.required, Validators.minLength(2)]],
      amount: [0, [Validators.required, Validators.min(0.01)]],
      date: ['', Validators.required],
      note: [''],
    });

    this.state.get().subscribe((id) => (this.propertyId = id));
  }

  ngOnInit() {
    const today = new Date().toISOString().split('T')[0];
    this.form.patchValue({ date: today });
  }

  save() {
    if (this.form.invalid) return;

    const transaction: Transaction = {
      propertyId: this.propertyId,
      ...this.form.value,
    } as Transaction;

    if (this.editingId) {
      this.txnService.update(this.editingId, transaction).subscribe(() => {
        this.resetForm();
        window.location.reload();
      });
    } else {
      this.txnService.add(transaction).subscribe(() => {
        this.resetForm();
        window.location.reload();
      });
    }
  }

  editTransaction(txn: Transaction) {
    this.editingId = txn.id || null;
    this.form.patchValue(txn);
  }

  cancelEdit() {
    this.editingId = null;
    this.resetForm();
  }

  private resetForm() {
    this.editingId = null;
    const today = new Date().toISOString().split('T')[0];
    this.form.reset({ date: today, type: 'income' });
  }
}
