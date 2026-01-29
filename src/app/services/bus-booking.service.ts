import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Location } from '../models/location.model';
import { Vendor } from '../models/vendor.model';
import { BusSchedule } from '../models/bus-schedule.model';
import { Booking } from '../models/booking.model';

@Injectable({
  providedIn: 'root'
})
export class BusBookingService {
  private apiUrl = 'http://localhost:3001/api/BusBooking';
  private mockLocations: Location[] = [
    { LocationId: 1, LocationName: 'Mumbai', Address: 'Mumbai Central Bus Station, Maharashtra 400008' },
    { LocationId: 2, LocationName: 'Pune', Address: 'Swargate Bus Stand, Pune, Maharashtra 411042' },
    { LocationId: 3, LocationName: 'Bangalore', Address: 'Kempegowda Bus Station, Bangalore, Karnataka 560009' },
    { LocationId: 4, LocationName: 'Hyderabad', Address: 'Mahatma Gandhi Bus Station, Hyderabad, Telangana 500012' },
    { LocationId: 5, LocationName: 'Chennai', Address: 'CMBT Bus Terminal, Chennai, Tamil Nadu 600023' },
    { LocationId: 6, LocationName: 'Delhi', Address: 'Kashmere Gate ISBT, Delhi 110006' },
    { LocationId: 7, LocationName: 'Goa', Address: 'Kadamba Bus Stand, Panaji, Goa 403001' },
    { LocationId: 8, LocationName: 'Ahmedabad', Address: 'Geeta Mandir Bus Stand, Ahmedabad, Gujarat 380001' }
  ];

  private mockVendors: Vendor[] = [
    { 
      VendorId: 1, 
      VendorName: 'RedBus Travels', 
      Email: 'support@redbus.in', 
      PhoneNumber: '+91-9876543210',
      Address: 'RedBus Office, Bangalore'
    },
    { 
      VendorId: 2, 
      VendorName: 'VRL Travels', 
      Email: 'booking@vrltravels.com', 
      PhoneNumber: '+91-8884400008',
      Address: 'VRL Bus Station, Hubli'
    },
    { 
      VendorId: 3, 
      VendorName: 'Sharma Travels', 
      Email: 'info@sharmatravels.in', 
      PhoneNumber: '+91-9988776655',
      Address: 'Sharma Travels, Delhi'
    },
    { 
      VendorId: 4, 
      VendorName: 'Orange Travels', 
      Email: 'care@orangetravels.in', 
      PhoneNumber: '+91-9000012345',
      Address: 'Orange Depot, Hyderabad'
    },
    { 
      VendorId: 5, 
      VendorName: 'SRS Travels', 
      Email: 'contact@srstravels.com', 
      PhoneNumber: '+91-7799001122',
      Address: 'SRS Office, Chennai'
    }
  ];

  private mockSchedules: BusSchedule[] = [
    {
      ScheduleId: 1,
      BusName: 'Mumbai-Pune Express',
      VendorId: 1,
      FromLocationId: 1,
      ToLocationId: 2,
      DepartureTime: '06:00',
      ArrivalTime: '09:30',
      TotalSeats: 45,
      AvailableSeats: 12,
      Price: 450.00,
      BusType: 'AC Seater'
    },
    {
      ScheduleId: 2,
      BusName: 'Bangalore-Chennai Volvo',
      VendorId: 2,
      FromLocationId: 3,
      ToLocationId: 5,
      DepartureTime: '22:00',
      ArrivalTime: '05:30',
      TotalSeats: 40,
      AvailableSeats: 8,
      Price: 850.00,
      BusType: 'AC Sleeper'
    },
    {
      ScheduleId: 3,
      BusName: 'Mumbai-Goa Luxury',
      VendorId: 3,
      FromLocationId: 1,
      ToLocationId: 7,
      DepartureTime: '18:00',
      ArrivalTime: '06:00',
      TotalSeats: 36,
      AvailableSeats: 5,
      Price: 1200.00,
      BusType: 'Multi-Axle AC Sleeper'
    },
    {
      ScheduleId: 4,
      BusName: 'Hyderabad-Bangalore Metro',
      VendorId: 4,
      FromLocationId: 4,
      ToLocationId: 3,
      DepartureTime: '21:30',
      ArrivalTime: '06:00',
      TotalSeats: 50,
      AvailableSeats: 20,
      Price: 750.00,
      BusType: 'AC Sleeper'
    },
    {
      ScheduleId: 5,
      BusName: 'Delhi-Jaipur Super Fast',
      VendorId: 3,
      FromLocationId: 6,
      ToLocationId: 8,
      DepartureTime: '07:00',
      ArrivalTime: '12:30',
      TotalSeats: 45,
      AvailableSeats: 28,
      Price: 550.00,
      BusType: 'AC Seater'
    },
    {
      ScheduleId: 6,
      BusName: 'Pune-Bangalore Overnight',
      VendorId: 2,
      FromLocationId: 2,
      ToLocationId: 3,
      DepartureTime: '17:00',
      ArrivalTime: '07:00',
      TotalSeats: 40,
      AvailableSeats: 15,
      Price: 950.00,
      BusType: 'AC Sleeper'
    },
    {
      ScheduleId: 7,
      BusName: 'Chennai-Hyderabad Premium',
      VendorId: 5,
      FromLocationId: 5,
      ToLocationId: 4,
      DepartureTime: '20:00',
      ArrivalTime: '06:30',
      TotalSeats: 35,
      AvailableSeats: 10,
      Price: 900.00,
      BusType: 'Volvo Multi-Axle'
    },
    {
      ScheduleId: 8,
      BusName: 'Mumbai-Bangalore Direct',
      VendorId: 1,
      FromLocationId: 1,
      ToLocationId: 3,
      DepartureTime: '16:00',
      ArrivalTime: '10:00',
      TotalSeats: 42,
      AvailableSeats: 18,
      Price: 1400.00,
      BusType: 'AC Sleeper'
    },
    {
      ScheduleId: 9,
      BusName: 'Ahmedabad-Mumbai AC',
      VendorId: 4,
      FromLocationId: 8,
      ToLocationId: 1,
      DepartureTime: '08:30',
      ArrivalTime: '18:00',
      TotalSeats: 48,
      AvailableSeats: 22,
      Price: 650.00,
      BusType: 'AC Seater'
    },
    {
      ScheduleId: 10,
      BusName: 'Goa-Bangalore Beach Express',
      VendorId: 5,
      FromLocationId: 7,
      ToLocationId: 3,
      DepartureTime: '19:00',
      ArrivalTime: '07:00',
      TotalSeats: 40,
      AvailableSeats: 7,
      Price: 1100.00,
      BusType: 'AC Sleeper'
    }
  ];

  private mockBookings: Booking[] = [];
  private bookingIdCounter = 1;

  constructor(private http: HttpClient) {}

  // ============== LOCATION ENDPOINTS ==============
  getLocations(): Observable<any> {
    return this.http.get(`${this.apiUrl}/GetAllLocation`);
  }

  addLocation(location: Location): Observable<any> {
    return this.http.post(`${this.apiUrl}/AddLocation`, location);
  }

  updateLocation(location: Location): Observable<any> {
    return this.http.put(`${this.apiUrl}/UpdateLocation`, location);
  }

  deleteLocation(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/DeleteLocationById?id=${id}`);
  }

  // ============== VENDOR ENDPOINTS ==============
  getVendors(): Observable<any> {
    return this.http.get(`${this.apiUrl}/GetAllVendor`);
  }

  addVendor(vendor: Vendor): Observable<any> {
    return this.http.post(`${this.apiUrl}/AddVendor`, vendor);
  }

  updateVendor(vendor: Vendor): Observable<any> {
    return this.http.put(`${this.apiUrl}/UpdateVendor`, vendor);
  }

  deleteVendor(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/DeleteVendorById?id=${id}`);
  }

  // ============== BUS SCHEDULE ENDPOINTS ==============
  getBusSchedules(): Observable<any> {
    return this.http.get(`${this.apiUrl}/GetAllBusSchedules`);
  }

  searchBusSchedules(fromLocationId: number, toLocationId: number, travelDate: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/SearchBus`, {
      params: {
        fromLocationId: fromLocationId.toString(),
        toLocationId: toLocationId.toString(),
        travelDate: travelDate
      }
    });
  }

  addBusSchedule(schedule: BusSchedule): Observable<any> {
    return this.http.post(`${this.apiUrl}/AddBusSchedule`, schedule);
  }

  updateBusSchedule(schedule: BusSchedule): Observable<any> {
    return this.http.put(`${this.apiUrl}/UpdateBusSchedule`, schedule);
  }

  deleteBusSchedule(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/DeleteBusScheduleById?id=${id}`);
  }

  // ============== BOOKING ENDPOINTS ==============
  getBookings(): Observable<any> {
    return this.http.get(`${this.apiUrl}/GetAllBooking`);
  }

  addBooking(booking: Booking): Observable<any> {
    return this.http.post(`${this.apiUrl}/AddBooking`, booking);
  }

  updateBooking(booking: Booking): Observable<any> {
    return this.http.put(`${this.apiUrl}/UpdateBooking`, booking);
  }

  deleteBooking(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/DeleteBookingById?id=${id}`);
  }
}
