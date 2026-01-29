import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BusBookingService } from '../../services/bus-booking.service';
import { Booking } from '../../models/booking.model';

@Component({
  selector: 'app-booking-admin',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './booking.component.html',
  styleUrl: './booking.component.css'
})
export class BookingAdminComponent implements OnInit {
  bookings: Booking[] = [];
  isLoading = false;
  bookingStatuses = ['Confirmed', 'Pending', 'Cancelled'];

  constructor(private busBookingService: BusBookingService) {}

  ngOnInit() {
    this.loadBookings();
  }

  loadBookings() {
    this.isLoading = true;
    this.busBookingService.getBookings().subscribe({
      next: (response) => {
        this.bookings = response.data || response;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading bookings:', error);
        this.isLoading = false;
      }
    });
  }

  onUpdateBookingStatus(booking: Booking, newStatus: string) {
    booking.BookingStatus = newStatus;
    this.busBookingService.updateBooking(booking).subscribe({
      next: () => {
        this.loadBookings();
      },
      error: (error) => console.error('Error updating booking:', error)
    });
  }

  onDeleteBooking(bookingId: number | undefined) {
    if (bookingId && confirm('Are you sure you want to delete this booking?')) {
      this.busBookingService.deleteBooking(bookingId).subscribe({
        next: () => this.loadBookings(),
        error: (error) => console.error('Error deleting booking:', error)
      });
    }
  }

  getStatusClass(status: string): string {
    switch (status) {
      case 'Confirmed':
        return 'status-confirmed';
      case 'Pending':
        return 'status-pending';
      case 'Cancelled':
        return 'status-cancelled';
      default:
        return '';
    }
  }
}
