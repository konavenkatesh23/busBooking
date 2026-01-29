import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { BusBookingService } from '../../services/bus-booking.service';
import { Location } from '../../models/location.model';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './search.component.html',
  styleUrl: './search.component.css'
})
export class SearchComponent implements OnInit {
  locations: Location[] = [];
  fromLocationId: number = 0;
  toLocationId: number = 0;
  travelDate: string = '';
  isLoading = false;

  constructor(
    private busBookingService: BusBookingService,
    private router: Router
  ) {}

  ngOnInit() {
    this.loadLocations();
  }

  loadLocations() {
    this.busBookingService.getLocations().subscribe({
      next: (response) => {
        this.locations = response.data || response;
      },
      error: (error) => console.error('Error loading locations:', error)
    });
  }

  onSearch() {
    if (this.fromLocationId && this.toLocationId && this.travelDate) {
      if (this.fromLocationId === this.toLocationId) {
        alert('From and To locations cannot be the same');
        return;
      }

      // Navigate to bus selection page with query parameters
      this.router.navigate(['/website/bus-selection'], {
        queryParams: {
          fromLocationId: this.fromLocationId,
          toLocationId: this.toLocationId,
          travelDate: this.travelDate
        }
      });
    } else {
      alert('Please fill all search fields');
    }
  }

  swapLocations() {
    const temp = this.fromLocationId;
    this.fromLocationId = this.toLocationId;
    this.toLocationId = temp;
  }

  getTodayDate(): string {
    return new Date().toISOString().split('T')[0];
  }
}
