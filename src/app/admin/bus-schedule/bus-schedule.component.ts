import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BusBookingService } from '../../services/bus-booking.service';
import { BusSchedule } from '../../models/bus-schedule.model';
import { Location } from '../../models/location.model';
import { Vendor } from '../../models/vendor.model';

@Component({
  selector: 'app-bus-schedule',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './bus-schedule.component.html',
  styleUrl: './bus-schedule.component.css'
})
export class BusScheduleComponent implements OnInit {
  busSchedules: BusSchedule[] = [];
  locations: Location[] = [];
  vendors: Vendor[] = [];
  selectedSchedule: BusSchedule | null = null;
  isEditing = false;
  isLoading = false;

  newSchedule: BusSchedule = {
    BusName: '',
    VendorId: 0,
    FromLocationId: 0,
    ToLocationId: 0,
    DepartureTime: '',
    ArrivalTime: '',
    TotalSeats: 0,
    AvailableSeats: 0,
    Price: 0,
    BusType: 'AC'
  };

  busTypes = ['AC', 'Non-AC', 'Sleeper', 'Semi-Sleeper'];

  constructor(private busBookingService: BusBookingService) {}

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    this.isLoading = true;
    
    // Load locations first
    this.busBookingService.getLocations().subscribe({
      next: (response) => {
        this.locations = response.data || response;
        
        // Then load vendors
        this.busBookingService.getVendors().subscribe({
          next: (response) => {
            this.vendors = response.data || response;
            
            // Finally load schedules after both are ready
            this.loadSchedules();
          }
        });
      }
    });
  }

  loadSchedules() {
    this.busBookingService.getBusSchedules().subscribe({
      next: (response) => {
        this.busSchedules = response.data || response;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading schedules:', error);
        this.isLoading = false;
      }
    });
  }

  onAddSchedule() {
    if (this.newSchedule.BusName && this.newSchedule.VendorId) {
      this.busBookingService.addBusSchedule(this.newSchedule).subscribe({
        next: () => {
          this.loadSchedules();
          this.resetForm();
        },
        error: (error) => console.error('Error adding schedule:', error)
      });
    }
  }

  onEditSchedule(schedule: BusSchedule) {
    this.selectedSchedule = schedule;
    this.newSchedule = { ...schedule };
    this.isEditing = true;
  }

  onUpdateSchedule() {
    if (this.newSchedule.ScheduleId) {
      this.busBookingService.updateBusSchedule(this.newSchedule).subscribe({
        next: () => {
          this.loadSchedules();
          this.resetForm();
        },
        error: (error) => console.error('Error updating schedule:', error)
      });
    }
  }

  onDeleteSchedule(scheduleId: number | undefined) {
    if (scheduleId && confirm('Are you sure you want to delete this schedule?')) {
      this.busBookingService.deleteBusSchedule(scheduleId).subscribe({
        next: () => this.loadSchedules(),
        error: (error) => console.error('Error deleting schedule:', error)
      });
    }
  }

  getLocationName(locationId: number): string {
    return this.locations.find(l => l.LocationId === locationId)?.LocationName || 'N/A';
  }

  getVendorName(vendorId: number): string {
    return this.vendors.find(v => v.VendorId === vendorId)?.VendorName || 'N/A';
  }

  resetForm() {
    this.newSchedule = {
      BusName: '',
      VendorId: 0,
      FromLocationId: 0,
      ToLocationId: 0,
      DepartureTime: '',
      ArrivalTime: '',
      TotalSeats: 0,
      AvailableSeats: 0,
      Price: 0,
      BusType: 'AC'
    };
    this.selectedSchedule = null;
    this.isEditing = false;
  }
}
