# Quick Start Guide

## Installation & Running the Project

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Start Development Server
```bash
npm start
```

### Step 3: Open in Browser
Navigate to: `http://localhost:4200`

---

## Using the Application

### For Customers (Website Module)

1. **Home Page**
   - Visit the home page to see overview and features
   - Click "Book a Ticket" to start booking

2. **Search Buses**
   - Select From Location
   - Select To Location
   - Choose Travel Date
   - Click "Search Buses"

3. **Select Bus**
   - View available buses
   - Compare prices and bus types
   - Click "Select Bus" to proceed

4. **Select Seats**
   - Click on available seats to select them
   - See real-time price calculation
   - View selection summary
   - Click "Proceed to Booking"

5. **Complete Booking**
   - Enter passenger details (Name, Email, Phone)
   - Accept terms and conditions
   - Click "Confirm Booking"
   - Get booking confirmation with Booking ID

---

### For Admins (Admin Module)

#### Vendor Management
1. Click "Admin" → "Vendor Management"
2. Add new vendors with contact details
3. Edit or delete existing vendors
4. View all vendors in table format

#### Location Management
1. Click "Admin" → "Location Management"
2. Add new locations/stops
3. Edit or delete locations
4. Manage all bus stop addresses

#### Bus Schedule Management
1. Click "Admin" → "Bus Schedule"
2. Create new bus routes
3. Set departure and arrival times
4. Configure seat capacity and pricing
5. Select bus type
6. Edit or delete schedules

#### Booking Management
1. Click "Admin" → "Booking Management"
2. View all customer bookings
3. Update booking status
4. Delete bookings if needed
5. Track booking details

---

## API Setup

The application is already configured to use:
```
https://projectapi.gerasim.in/api/BusBooking
```

All API calls are handled by `BusBookingService` located in:
```
src/app/services/bus-booking.service.ts
```

---

## File Structure Reference

```
src/app/
├── models/              → Data interfaces
├── services/            → API service
├── admin/              → Admin components
├── website/            → Customer booking components
├── layout/             → Main layout template
└── home/               → Landing page
```

---

## Common Tasks

### Adding a New Location
1. Go to Admin → Location Management
2. Fill in Location Name and Address
3. Click "Add Location"
4. Location appears in the list

### Creating a Bus Schedule
1. Go to Admin → Bus Schedule
2. Fill in all details:
   - Bus Name
   - Select Vendor
   - Select From/To Locations
   - Set Times
   - Set Seat Capacity
   - Set Price
3. Click "Add Schedule"

### Searching and Booking a Bus
1. Go to Website → Search
2. Select locations and date
3. Click "Search Buses"
4. Select a bus from results
5. Select your preferred seats
6. Enter passenger details
7. Complete booking

---

## Troubleshooting

### Application Not Loading
- Clear browser cache
- Try in incognito/private mode
- Check console for errors (F12)

### API Errors
- Check internet connection
- Verify API endpoint is accessible
- Check browser console for error details

### Form Validation Issues
- Ensure all required fields are filled
- Check email format is valid
- Verify phone number is 10 digits

---

## Development Commands

```bash
# Start development server
npm start

# Build for production
npm build

# Run tests
npm test

# Watch mode
npm watch
```

---

## Browser Requirements
- Modern browser with ES2020+ support
- JavaScript enabled
- Cookies enabled for session storage

---

## Contact & Support

For issues or questions about the project, refer to the detailed documentation in `PROJECT_DOCUMENTATION.md`.
