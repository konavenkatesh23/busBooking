import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { BusBookingService } from '../../services/bus-booking.service';
import { Location } from '../../models/location.model';
import { BusSchedule } from '../../models/bus-schedule.model';

@Component({
  selector: 'app-bus-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './bus-list.component.html'
})
export class BusListComponent implements OnInit {
  fromLocationId = 0;
  toLocationId = 0;
  travelDate = '';
  locations: Location[] = [];
  locationMap = new Map<number, Location>();
  schedules: BusSchedule[] = [];
  isLoading = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private busService: BusBookingService
  ) {}

  ngOnInit(): void {
    this.loadLocations();
    this.route.queryParams.subscribe(params => {
      this.fromLocationId = +(params['fromLocationId'] || 0);
      this.toLocationId = +(params['toLocationId'] || 0);
      this.travelDate = params['travelDate'] || '';
      this.search();
    });
  }

  loadLocations(): void {
    this.busService.getLocations().subscribe({
      next: (res: any) => {
        this.locations = res?.data ?? res ?? [];
        this.locationMap = new Map(this.locations.map(l => [l.LocationId as number, l]));
      },
      error: err => console.error('Error loading locations', err)
    });
  }

  locationName(id: number): string {
    return this.locationMap.get(id)?.LocationName ?? 'Unknown';
  }

  search(): void {
    if (!this.fromLocationId || !this.toLocationId || !this.travelDate) {
      this.schedules = [];
      return;
    }
    this.isLoading = true;
    this.busService
      .searchBusSchedules(this.fromLocationId, this.toLocationId, this.travelDate)
      .subscribe({
        next: res => {
          this.schedules = (res as any)?.data ?? (res as any) ?? [];
          this.isLoading = false;
        },
        error: err => {
          console.error('Error searching buses', err);
          this.isLoading = false;
        }
      });
  }

  goBack(): void {
    this.router.navigate(['/']);
  }
}