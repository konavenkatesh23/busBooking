import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { PaymentDetails } from '../models/payment.model';

@Injectable({
  providedIn: 'root'
})
export class PaymentService {
  private apiUrl = 'http://localhost:3000/api/Payment';
  private readonly UPI_ID = '8977172004@ibl';
  private paymentsData: PaymentDetails[] = [];
  private paymentIdCounter = 1000;

  constructor(private http: HttpClient) {}

  /**
   * Generate UPI QR Code for payment
   */
  generateUPIQRCode(amount: number): Observable<string> {
    const upiString = `upi://pay?pa=${this.UPI_ID}&pn=Bus%20Booking&am=${amount}&tn=Bus%20Ticket%20Payment`;
    const encodedUPI = encodeURIComponent(upiString);
    
    // Use QR code generation API
    const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodedUPI}`;
    return of(qrCodeUrl);
  }

  /**
   * Create payment record
   */
  createPayment(bookingId: number, amount: number): Observable<PaymentDetails> {
    const paymentId = `PAY${this.paymentIdCounter++}`;
    
    return new Observable(observer => {
      this.generateUPIQRCode(amount).subscribe(qrCode => {
        const payment: PaymentDetails = {
          PaymentId: paymentId,
          BookingId: bookingId,
          Amount: amount,
          UPIId: this.UPI_ID,
          QRCode: qrCode,
          PaymentStatus: 'Pending',
          PaymentMethod: 'UPI',
          CreatedAt: new Date()
        };

        this.paymentsData.push(payment);
        observer.next(payment);
        observer.complete();
      });
    });
  }

  /**
   * Verify payment (simulates mobile payment verification)
   */
  verifyPayment(paymentId: string, transactionId: string): Observable<any> {
    return new Observable(observer => {
      setTimeout(() => {
        const payment = this.paymentsData.find(p => p.PaymentId === paymentId);
        if (payment) {
          // Simulate payment verification
          const random = Math.random();
          if (random > 0.1) { // 90% success rate
            payment.PaymentStatus = 'Completed';
            payment.TransactionId = transactionId;
            payment.TransactionTime = new Date();
            observer.next({ success: true, message: 'Payment verified successfully', payment });
          } else {
            payment.PaymentStatus = 'Failed';
            observer.next({ success: false, message: 'Payment verification failed', payment });
          }
        } else {
          observer.next({ success: false, message: 'Payment not found' });
        }
        observer.complete();
      }, 2000); // Simulate network delay
    });
  }

  /**
   * Get payment by ID
   */
  getPayment(paymentId: string): Observable<PaymentDetails | null> {
    const payment = this.paymentsData.find(p => p.PaymentId === paymentId);
    return of(payment || null);
  }

  /**
   * Get payment by booking ID
   */
  getPaymentByBookingId(bookingId: number): Observable<PaymentDetails | null> {
    const payment = this.paymentsData.find(p => p.BookingId === bookingId);
    return of(payment || null);
  }

  /**
   * Get UPI ID
   */
  getUPIId(): string {
    return this.UPI_ID;
  }

  /**
   * Generate manual UPI link for scanning
   */
  generateUPILink(amount: number): string {
    return `upi://pay?pa=${this.UPI_ID}&pn=Bus%20Booking&am=${amount}&tn=Bus%20Ticket%20Payment`;
  }
}
