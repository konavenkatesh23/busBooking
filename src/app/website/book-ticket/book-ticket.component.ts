import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { BusBookingService } from '../../services/bus-booking.service';
import { PaymentComponent } from '../payment/payment.component';
import { Booking } from '../../models/booking.model';
import { BusSchedule } from '../../models/bus-schedule.model';
import { PaymentDetails } from '../../models/payment.model';

interface SelectedSeatsData {
  seats: number[];
  totalPrice: number;
  numberOfSeats: number;
}

@Component({
  selector: 'app-book-ticket',
  standalone: true,
  imports: [CommonModule, FormsModule, PaymentComponent],
  templateUrl: './book-ticket.component.html',
  styleUrl: './book-ticket.component.css'
})
export class BookTicketComponent implements OnInit {
  selectedBus: BusSchedule | null = null;
  selectedSeatsData: SelectedSeatsData | null = null;

  passengerForm = {
    name: '',
    email: '',
    phone: '',
    acceptTerms: false
  };

  isLoading = false;
  bookingSuccess = false;
  bookingError = '';
  bookingId: number | null = null;
  
  // Payment states
  showPayment = false;
  paymentPending = false;
  tempBooking: Booking | null = null;

  constructor(
    private busBookingService: BusBookingService,
    private router: Router
  ) {}

  ngOnInit() {
    const busData = sessionStorage.getItem('selectedBus');
    const seatsData = sessionStorage.getItem('selectedSeats');

    if (!busData || !seatsData) {
      this.router.navigate(['/website/search']);
      return;
    }

    this.selectedBus = JSON.parse(busData);
    this.selectedSeatsData = JSON.parse(seatsData);
  }

  submitBooking() {
    if (!this.validateForm()) {
      return;
    }

    this.isLoading = true;
    this.bookingError = '';

    // Create temporary booking (not submitted yet)
    this.tempBooking = {
      ScheduleId: this.selectedBus?.ScheduleId || 0,
      PassengerName: this.passengerForm.name,
      PassengerEmail: this.passengerForm.email,
      PassengerPhone: this.passengerForm.phone,
      NumberOfSeats: this.selectedSeatsData?.numberOfSeats || 0,
      TotalPrice: this.selectedSeatsData?.totalPrice || 0,
      BookingStatus: 'Pending'
    };

    // Show payment gateway
    this.showPayment = true;
    this.isLoading = false;
    this.paymentPending = true;
  }

  /**
   * Handle successful payment
   */
  onPaymentSuccess(paymentDetails: PaymentDetails) {
    if (!this.tempBooking) {
      this.bookingError = 'Booking information lost. Please try again.';
      return;
    }

    // Update booking status after successful payment
    this.tempBooking.BookingStatus = 'Confirmed';

    this.isLoading = true;
    this.busBookingService.addBooking(this.tempBooking).subscribe({
      next: (response) => {
        this.isLoading = false;
        this.paymentPending = false;
        this.bookingSuccess = true;
        this.bookingId = response.bookingId || response.id || response.BookingId;
        
        // Store booking confirmation
        sessionStorage.setItem('lastBookingId', this.bookingId?.toString() || '');
        sessionStorage.setItem('paymentId', paymentDetails.PaymentId || '');
        
        // Clear session storage after successful booking
        setTimeout(() => {
          sessionStorage.removeItem('selectedBus');
          sessionStorage.removeItem('selectedSeats');
          sessionStorage.removeItem('searchCriteria');
        }, 3000);
      },
      error: (error) => {
        this.isLoading = false;
        this.bookingError = 'Error confirming booking after payment. Please contact support.';
        console.error('Error creating booking:', error);
      }
    });
  }

  /**
   * Handle payment cancellation
   */
  onPaymentCancel() {
    this.showPayment = false;
    this.paymentPending = false;
    this.tempBooking = null;
    this.bookingError = 'Payment was cancelled. Your booking was not completed.';
  }

  validateForm(): boolean {
    if (!this.passengerForm.name.trim()) {
      this.bookingError = 'Please enter your name';
      return false;
    }
    if (!this.passengerForm.email.trim() || !this.isValidEmail(this.passengerForm.email)) {
      this.bookingError = 'Please enter a valid email';
      return false;
    }
    if (!this.passengerForm.phone.trim() || !this.isValidPhone(this.passengerForm.phone)) {
      this.bookingError = 'Please enter a valid phone number';
      return false;
    }
    if (!this.passengerForm.acceptTerms) {
      this.bookingError = 'Please accept terms and conditions';
      return false;
    }
    return true;
  }

  isValidEmail(email: string): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  isValidPhone(phone: string): boolean {
    return /^\d{10}$/.test(phone.replace(/\D/g, ''));
  }

  bookNewTicket() {
    this.router.navigate(['/website/search']);
  }
}
