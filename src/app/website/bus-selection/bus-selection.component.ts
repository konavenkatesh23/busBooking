import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';
import { BusBookingService } from '../../services/bus-booking.service';
import { BusSchedule } from '../../models/bus-schedule.model';
import { Location } from '../../models/location.model';

interface SearchCriteria {
  fromLocationId: number;
  toLocationId: number;
  travelDate: string;
}

@Component({
  selector: 'app-bus-selection',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './bus-selection.component.html',
  styleUrl: './bus-selection.component.css'
})
export class BusSelectionComponent implements OnInit {
  buses: BusSchedule[] = [];
  filteredBuses: BusSchedule[] = [];
  locations: Location[] = [];
  isLoading = false;
  searchCriteria: SearchCriteria | null = null;

  constructor(
    private busBookingService: BusBookingService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      if (!params['fromLocationId'] || !params['toLocationId'] || !params['travelDate']) {
        this.router.navigate(['/website/search']);
        return;
      }

      this.searchCriteria = {
        fromLocationId: +params['fromLocationId'],
        toLocationId: +params['toLocationId'],
        travelDate: params['travelDate']
      };
      
      this.loadLocations();
      this.loadBuses();
    });
  }

  loadLocations() {
    this.busBookingService.getLocations().subscribe({
      next: (response) => {
        this.locations = response.data || response;
      }
    });
  }

  loadBuses() {
    this.isLoading = true;
    if (this.searchCriteria) {
      this.busBookingService.searchBusSchedules(
        this.searchCriteria.fromLocationId,
        this.searchCriteria.toLocationId,
        this.searchCriteria.travelDate
      ).subscribe({
        next: (response) => {
          this.buses = response.data || response;
          this.filteredBuses = this.buses;
          this.isLoading = false;
        },
        error: (error) => {
          console.error('Error loading buses:', error);
          this.isLoading = false;
          // Load all buses if search API fails
          this.loadAllBuses();
        }
      });
    }
  }

  loadAllBuses() {
    this.busBookingService.getBusSchedules().subscribe({
      next: (response) => {
        this.buses = response.data || response;
        this.filterBuses();
      }
    });
  }

  filterBuses() {
    if (!this.searchCriteria) return;
    this.filteredBuses = this.buses.filter(bus =>
      bus.FromLocationId === this.searchCriteria!.fromLocationId &&
      bus.ToLocationId === this.searchCriteria!.toLocationId &&
      bus.AvailableSeats > 0
    );
  }

  getLocationName(locationId: number): string {
    return this.locations.find(l => l.LocationId === locationId)?.LocationName || 'Unknown';
  }

  selectBus(bus: BusSchedule) {
    sessionStorage.setItem('selectedBus', JSON.stringify(bus));
    this.router.navigate(['/website/ticket-selection']);
  }

  backToSearch() {
    this.router.navigate(['/website/search']);
  }
}
