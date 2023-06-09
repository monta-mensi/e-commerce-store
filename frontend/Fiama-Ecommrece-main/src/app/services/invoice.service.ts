import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Invoice } from '../models/Invoice.model';

@Injectable({
  providedIn: 'root'
})
export class InvoiceService {

  constructor(private http: HttpClient) { }

  getInvoices() {
    return this.http.get("http://localhost:8000/invoice/invoices/");
  }

  addInvoice(invoice: Invoice) {
    return this.http.post("http://localhost:8000/invoice/invoices/", invoice);
  }

  updateInvoice(id: number, invoice: Invoice) {
    return this.http.put("http://localhost:8000/invoice/invoices/"+ id + '/', invoice);
  }

  deleteInvoiceById(id: number) {
    return this.http.delete("http://localhost:8000/invoice/invoices/"+ id + '/');
  }
}
