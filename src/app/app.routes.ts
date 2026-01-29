import { Routes } from '@angular/router';
import { LayoutComponent } from './layout/layout.component';
import { HomeComponent } from './home/home.component';
import { SearchComponent } from './website/search/search.component';
import { BusSelectionComponent } from './website/bus-selection/bus-selection.component';
import { BusTicketSelectionComponent } from './website/bus-ticket-selection/bus-ticket-selection.component';
import { BookTicketComponent } from './website/book-ticket/book-ticket.component';
import { VendorComponent } from './admin/vendor/vendor.component';
import { LocationComponent } from './admin/location/location.component';
import { BusScheduleComponent } from './admin/bus-schedule/bus-schedule.component';
import { BookingAdminComponent } from './admin/booking/booking.component';

export const routes: Routes = [
  {
    path: '',
    component: LayoutComponent,
    children: [
      { path: '', component: HomeComponent },
      
      // Website Routes
      {
        path: 'website',
        children: [
          { path: 'search', component: SearchComponent },
          { path: 'bus-selection', component: BusSelectionComponent },
          { path: 'ticket-selection', component: BusTicketSelectionComponent },
          { path: 'book-ticket', component: BookTicketComponent }
        ]
      },

      // Admin Routes
      {
        path: 'admin',
        children: [
          { path: 'vendor', component: VendorComponent },
          { path: 'location', component: LocationComponent },
          { path: 'bus-schedule', component: BusScheduleComponent },
          { path: 'booking', component: BookingAdminComponent }
        ]
      }
    ]
  }
];
