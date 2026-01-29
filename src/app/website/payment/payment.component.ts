import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PaymentService } from '../../services/payment.service';
import { PaymentDetails } from '../../models/payment.model';

@Component({
  selector: 'app-payment',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './payment.component.html',
  styleUrl: './payment.component.css'
})
export class PaymentComponent implements OnInit {
  @Input() bookingId: number = 0;
  @Input() amount: number = 0;
  @Input() passengerName: string = '';
  @Output() paymentSuccess = new EventEmitter<PaymentDetails>();
  @Output() paymentCancel = new EventEmitter<void>();

  payment: PaymentDetails | null = null;
  isLoading = true;
  paymentProcessing = false;
  paymentStatus: 'pending' | 'verifying' | 'success' | 'failed' = 'pending';
  transactionId = '';
  errorMessage = '';
  successMessage = '';
  upiId = '';

  constructor(private paymentService: PaymentService) {}

  ngOnInit() {
    this.upiId = this.paymentService.getUPIId();
    this.createPayment();
  }

  /**
   * Create payment and generate QR code
   */
  createPayment() {
    this.paymentService.createPayment(this.bookingId, this.amount).subscribe({
      next: (paymentData) => {
        this.payment = paymentData;
        this.isLoading = false;
      },
      error: (err) => {
        this.errorMessage = 'Failed to create payment. Please try again.';
        this.isLoading = false;
      }
    });
  }

  /**
   * Simulate payment verification after scanning QR code
   */
  verifyPayment() {
    if (!this.transactionId.trim()) {
      this.errorMessage = 'Please enter transaction ID after payment';
      return;
    }

    if (!this.payment) {
      this.errorMessage = 'Payment not initialized';
      return;
    }

    this.paymentProcessing = true;
    this.paymentStatus = 'verifying';
    this.errorMessage = '';

    this.paymentService.verifyPayment(this.payment.PaymentId!, this.transactionId).subscribe({
      next: (response) => {
        if (response.success) {
          this.paymentStatus = 'success';
          this.successMessage = '✅ Payment verified successfully! Your ticket is confirmed.';
          this.payment = response.payment;
          
          // Emit success after 2 seconds
          setTimeout(() => {
            this.paymentSuccess.emit(this.payment!);
          }, 2000);
        } else {
          this.paymentStatus = 'failed';
          this.errorMessage = response.message || 'Payment verification failed. Please try again.';
        }
        this.paymentProcessing = false;
      },
      error: (err) => {
        this.paymentStatus = 'failed';
        this.errorMessage = 'Error verifying payment. Please try again.';
        this.paymentProcessing = false;
      }
    });
  }

  /**
   * Copy UPI ID to clipboard
   */
  copyUPIId() {
    navigator.clipboard.writeText(this.upiId).then(() => {
      this.successMessage = '✅ UPI ID copied!';
      setTimeout(() => this.successMessage = '', 2000);
    });
  }

  /**
   * Open UPI app for payment
   */
  openUPIApp() {
    const upiLink = this.paymentService.generateUPILink(this.amount);
    window.location.href = upiLink;
  }

  /**
   * Cancel payment
   */
  cancelPayment() {
    this.paymentCancel.emit();
  }

  /**
   * Retry payment
   */
  retryPayment() {
    this.paymentStatus = 'pending';
    this.transactionId = '';
    this.errorMessage = '';
    this.paymentProcessing = false;
  }
}
