import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { Transaction } from '../../core/models/transaction.model';
import { MatTableModule } from '@angular/material/table';
import { CommonModule } from '@angular/common';
import { TransactionService } from '../../core/services/transaction';

@Component({
  selector: 'app-transactions',
  imports: [CommonModule, MatTableModule],  
  templateUrl: './transactions.html',
  styleUrl: './transactions.scss',
})
export class Transactions {
  displayedColumns: string[] = ['fundName', 'type', 'amount', 'date'];
  transactions: Transaction[] = [];

  constructor(private txService: TransactionService) {}

  ngOnInit(): void {
    this.txService.getAll().subscribe({
    next: (tx) => (this.transactions = tx),
    error: (err) => console.error('Error al obtener transacciones', err)
  });
  }
}
