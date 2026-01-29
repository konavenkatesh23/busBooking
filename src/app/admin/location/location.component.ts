import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BusBookingService } from '../../services/bus-booking.service';
import { Location } from '../../models/location.model';

@Component({
  selector: 'app-location',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './location.component.html',
  styleUrl: './location.component.css'
})
export class LocationComponent implements OnInit {
  locations: Location[] = [];
  selectedLocation: Location | null = null;
  isEditing = false;
  isLoading = false;

  newLocation: Location = {
    LocationName: '',
    Address: ''
  };

  constructor(private busBookingService: BusBookingService) {}

  ngOnInit() {
    this.loadLocations();
  }

  loadLocations() {
    this.isLoading = true;
    this.busBookingService.getLocations().subscribe({
      next: (response) => {
        this.locations = response.data || response;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading locations:', error);
        this.isLoading = false;
      }
    });
  }

  onAddLocation() {
    if (this.newLocation.LocationName && this.newLocation.Address) {
      this.busBookingService.addLocation(this.newLocation).subscribe({
        next: () => {
          this.loadLocations();
          this.resetForm();
        },
        error: (error) => console.error('Error adding location:', error)
      });
    }
  }

  onEditLocation(location: Location) {
    this.selectedLocation = location;
    this.newLocation = { ...location };
    this.isEditing = true;
  }

  onUpdateLocation() {
    if (this.newLocation.LocationId) {
      this.busBookingService.updateLocation(this.newLocation).subscribe({
        next: () => {
          this.loadLocations();
          this.resetForm();
        },
        error: (error) => console.error('Error updating location:', error)
      });
    }
  }

  onDeleteLocation(locationId: number | undefined) {
    if (locationId && confirm('Are you sure you want to delete this location?')) {
      this.busBookingService.deleteLocation(locationId).subscribe({
        next: () => this.loadLocations(),
        error: (error) => console.error('Error deleting location:', error)
      });
    }
  }

  resetForm() {
    this.newLocation = {
      LocationName: '',
      Address: ''
    };
    this.selectedLocation = null;
    this.isEditing = false;
  }
}
