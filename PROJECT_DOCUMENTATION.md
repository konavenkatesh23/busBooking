# Bus Booking Website - Angular Project

A complete bus booking system built with Angular 21 featuring admin management and customer booking modules.

## Project Overview

This is a fully functional bus booking website with two main modules:
- **Admin Module**: Manage vendors, locations, bus schedules, and bookings
- **Website Module**: Customer booking flow with search, seat selection, and confirmation

## API Integration

The project uses the following API endpoint:
- **Base URL**: `https://projectapi.gerasim.in/api/BusBooking`

## Project Structure

```
src/app/
├── models/                    # Data models
│   ├── location.model.ts
│   ├── vendor.model.ts
│   ├── bus-schedule.model.ts
│   └── booking.model.ts
├── services/
│   └── bus-booking.service.ts # API service for all operations
├── admin/                     # Admin module
│   ├── vendor/               # Vendor CRUD
│   ├── location/             # Location CRUD
│   ├── bus-schedule/         # Bus Schedule CRUD
│   └── booking/              # Booking management
├── website/                  # Website module (customer booking)
│   ├── search/              # Search page
│   ├── bus-selection/       # Bus selection
│   ├── bus-ticket-selection/ # Seat selection
│   └── book-ticket/         # Booking confirmation
├── layout/                   # Main layout component
├── home/                     # Home/Landing page
└── app.ts                   # Root component
```

## Features

### Admin Module Features
1. **Vendor Management**
   - Add, edit, delete vendors
   - View all vendors with their contact details

2. **Location Management**
   - Add, edit, delete locations
   - Manage bus stops and terminal locations

3. **Bus Schedule Management**
   - Create and manage bus routes
   - Set departure/arrival times
   - Manage seat capacity and pricing
   - Bus type selection (AC, Non-AC, Sleeper, Semi-Sleeper)

4. **Booking Management**
   - View all bookings
   - Update booking status
   - Delete bookings

### Website Module Features
1. **Search Page**
   - Search buses by location and date
   - Swap locations with one click
   - Minimum date restriction

2. **Bus Selection**
   - View available buses with details
   - Sort and filter buses
   - Real-time seat availability

3. **Seat Selection**
   - Interactive seat map
   - Visual feedback for selected seats
   - Real-time price calculation
   - Seat availability visualization

4. **Booking Confirmation**
   - Passenger details form
   - Trip summary
   - Booking confirmation with booking ID
   - Email confirmation

## Getting Started

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open browser and navigate to:
```
http://localhost:4200
```

### Build

To build the project for production:
```bash
npm run build
```

## API Endpoints Used

### Location APIs
- `GET /GetBusLocations` - Get all locations
- `POST /AddLocation` - Add new location
- `PUT /UpdateLocation` - Update location
- `DELETE /DeleteLocation/{id}` - Delete location

### Vendor APIs
- `GET /GetVendors` - Get all vendors
- `POST /AddVendor` - Add new vendor
- `PUT /UpdateVendor` - Update vendor
- `DELETE /DeleteVendor/{id}` - Delete vendor

### Bus Schedule APIs
- `GET /GetSchedules` - Get all schedules
- `GET /SearchSchedules` - Search schedules by location and date
- `POST /AddSchedule` - Add new schedule
- `PUT /UpdateSchedule` - Update schedule
- `DELETE /DeleteSchedule/{id}` - Delete schedule

### Booking APIs
- `GET /GetBookings` - Get all bookings
- `POST /AddBooking` - Create new booking
- `PUT /UpdateBooking` - Update booking
- `DELETE /DeleteBooking/{id}` - Delete booking

## Data Models

### Location
```typescript
{
  LocationId?: number;
  LocationName: string;
  Address: string;
  CreatedAt?: Date;
  UpdatedAt?: Date;
}
```

### Vendor
```typescript
{
  VendorId?: number;
  VendorName: string;
  Email: string;
  PhoneNumber: string;
  Address: string;
  CreatedAt?: Date;
  UpdatedAt?: Date;
}
```

### BusSchedule
```typescript
{
  ScheduleId?: number;
  BusName: string;
  VendorId: number;
  FromLocationId: number;
  ToLocationId: number;
  DepartureTime: string;
  ArrivalTime: string;
  TotalSeats: number;
  AvailableSeats: number;
  Price: number;
  BusType: string;
  CreatedAt?: Date;
  UpdatedAt?: Date;
}
```

### Booking
```typescript
{
  BookingId?: number;
  ScheduleId: number;
  PassengerName: string;
  PassengerEmail: string;
  PassengerPhone: string;
  NumberOfSeats: number;
  TotalPrice: number;
  BookingStatus: string;
  BookingDate?: Date;
  CreatedAt?: Date;
  UpdatedAt?: Date;
}
```

## Routing

The application uses lazy loaded routes:

- `/` - Home page
- `/website/search` - Bus search page
- `/website/bus-selection` - Bus selection page
- `/website/ticket-selection` - Seat selection page
- `/website/book-ticket` - Booking confirmation page
- `/admin/vendor` - Vendor management
- `/admin/location` - Location management
- `/admin/bus-schedule` - Bus schedule management
- `/admin/booking` - Booking management

## Technologies Used

- **Angular**: 21.0.0
- **TypeScript**: Latest
- **Angular Forms**: For form handling
- **HttpClient**: For API calls
- **RxJS**: For reactive programming
- **CSS3**: For styling with gradients and flexbox

## Key Components

### BusBookingService
Central service for all API operations with methods for:
- Location management
- Vendor management
- Bus schedule management
- Booking management

### SessionStorage Usage
- `searchCriteria` - Stores search parameters
- `selectedBus` - Stores selected bus details
- `selectedSeats` - Stores seat selection and pricing

## Styling

The application uses:
- Modern gradient backgrounds
- Responsive grid layouts
- Card-based UI design
- Interactive buttons and forms
- Mobile-responsive design

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Development Notes

1. **State Management**: Uses browser's sessionStorage for temporary state during booking flow
2. **API Errors**: Gracefully handles API errors with user-friendly messages
3. **Form Validation**: Comprehensive validation for all forms
4. **Responsive Design**: Fully responsive on mobile, tablet, and desktop

## Future Enhancements

- Payment gateway integration
- User authentication
- Booking history
- Cancellation and refund management
- SMS/Email notifications
- Admin dashboard with analytics
- Seat layout customization
- Multi-language support

## License

This project is open source and available under the MIT License.

## Support

For support or issues, please contact the development team.
