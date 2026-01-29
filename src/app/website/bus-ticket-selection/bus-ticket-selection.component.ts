import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { BusSchedule } from '../../models/bus-schedule.model';

@Component({
  selector: 'app-bus-ticket-selection',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './bus-ticket-selection.component.html',
  styleUrl: './bus-ticket-selection.component.css'
})
export class BusTicketSelectionComponent implements OnInit {
  selectedBus: BusSchedule | null = null;
  seats: any[] = [];
  selectedSeats: number[] = [];
  totalPrice: number = 0;
  seatsPerRow = 6;

  constructor(private router: Router) {}

  ngOnInit() {
    const busData = sessionStorage.getItem('selectedBus');
    if (!busData) {
      this.router.navigate(['/website/search']);
      return;
    }

    this.selectedBus = JSON.parse(busData);
    this.generateSeats();
  }

  generateSeats() {
    if (!this.selectedBus) return;

    const totalSeats = this.selectedBus.TotalSeats;
    const availableSeats = this.selectedBus.AvailableSeats;

    for (let i = 1; i <= totalSeats; i++) {
      this.seats.push({
        seatNumber: i,
        isAvailable: i <= availableSeats,
        isSelected: false
      });
    }
  }

  toggleSeatSelection(seat: any) {
    if (!seat.isAvailable) return;

    seat.isSelected = !seat.isSelected;
    this.updateSelectedSeats();
  }

  updateSelectedSeats() {
    this.selectedSeats = this.seats
      .filter(s => s.isSelected)
      .map(s => s.seatNumber);

    this.totalPrice = this.selectedSeats.length * (this.selectedBus?.Price || 0);
  }

  getSeatClass(seat: any): string {
    if (!seat.isAvailable) return 'seat-unavailable';
    if (seat.isSelected) return 'seat-selected';
    return 'seat-available';
  }

  proceedToBooking() {
    if (this.selectedSeats.length === 0) {
      alert('Please select at least one seat');
      return;
    }

    sessionStorage.setItem('selectedSeats', JSON.stringify({
      seats: this.selectedSeats,
      totalPrice: this.totalPrice,
      numberOfSeats: this.selectedSeats.length
    }));

    this.router.navigate(['/website/book-ticket']);
  }

  backToBusSelection() {
    this.router.navigate(['/website/bus-selection']);
  }
}
