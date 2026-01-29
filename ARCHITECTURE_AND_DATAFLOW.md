# Architecture & Data Flow Diagram

## Application Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    ANGULAR APPLICATION                       │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  ┌──────────────────────────────────────────────────────┐  │
│  │              LAYOUT COMPONENT (Navbar)              │  │
│  └──────────────────────────────────────────────────────┘  │
│                            │                                 │
│         ┌──────────────────┼──────────────────┐             │
│         │                  │                  │             │
│    ┌────▼────┐      ┌─────▼─────┐      ┌────▼────┐       │
│    │   HOME   │      │   ADMIN   │      │ WEBSITE  │       │
│    └──────────┘      │  MODULE   │      │  MODULE  │       │
│                      └─────┬─────┘      └────┬────┘       │
│                            │                 │             │
│     ┌──────────────────────┼─────┐    ┌──────┴──────┐     │
│     │                      │     │    │             │     │
│  ┌──▼──┐  ┌────────┐  ┌───▼──┐ ┌▼──┐ │       │    │     │
│  │Vendor│  │Location│  │Bus   │ │Book│    ┌──▼──┐│    │     │
│  │Mgmt  │  │ Mgmt   │  │Sch   │ │ing │    │Search││    │     │
│  └──────┘  └────────┘  └──────┘ └───┘    └──┬──┘│    │     │
│                                           │    │    │     │
│                                      ┌────▼────▼───▼┐    │
│                                      │  Bus Selection│    │
│                                      └────┬──────────┘    │
│                                           │               │
│                                      ┌────▼──────────┐    │
│                                      │ Seat Selection│    │
│                                      └────┬──────────┘    │
│                                           │               │
│                                      ┌────▼──────────┐    │
│                                      │ Booking Form  │    │
│                                      └───────────────┘    │
│                                                           │
└───────────────────────────────────────────────────────────┘
                            │
                      ┌─────▼─────┐
                      │ Router    │
                      └──────────┘
                            │
                      ┌─────▼─────────────────┐
                      │ BusBookingService     │
                      │ (API Layer)           │
                      └──────────┬────────────┘
                                 │
                    ┌────────────┼────────────┐
                    │            │            │
              ┌─────▼─┐    ┌────▼─────┐ ┌───▼────┐
              │HTTP   │    │Location  │ │ Bus    │
              │Client │    │API       │ │ Schedule
              └───────┘    └──────────┘ │ API
                                        └───────┐
                                                │
                    ┌──────────────────────────┼──────────────┐
                    │                          │              │
              ┌─────▼──────┐          ┌────────▼──┐    ┌─────▼──┐
              │ Vendor API │          │Booking API│    │ Other  │
              └────────────┘          └───────────┘    │ APIs   │
                                                       └────────┘
                            │
        ┌───────────────────┼───────────────────┐
        │                   │                   │
        │  https://projectapi.gerasim.in/api/BusBooking
        │
        ├─ GetBusLocations
        ├─ GetVendors
        ├─ GetSchedules
        ├─ GetBookings
        ├─ SearchSchedules
        ├─ AddLocation/Vendor/Schedule/Booking
        ├─ UpdateLocation/Vendor/Schedule/Booking
        └─ DeleteLocation/Vendor/Schedule/Booking
```

---

## Data Flow Diagram

### 1. Admin Vendor Management Flow
```
┌────────────────────────────────┐
│  Vendor Management Component   │
└────────┬───────────────────────┘
         │
         ├─ Form Input (Add/Edit)
         │
    ┌────▼────────────────┐
    │ BusBookingService   │
    │  - addVendor()      │
    │  - updateVendor()   │
    │  - deleteVendor()   │
    └────┬────────────────┘
         │
         │ HTTP Request
         │
    ┌────▼──────────────────────────┐
    │ API: /AddVendor (POST)         │
    │      /UpdateVendor (PUT)       │
    │      /DeleteVendor (DELETE)    │
    └────┬──────────────────────────┘
         │
    ┌────▼──────────────┐
    │ Response Handler  │
    │ (Success/Error)   │
    └────┬──────────────┘
         │
    ┌────▼──────────────────┐
    │ Update UI             │
    │ Reload Vendor List    │
    └──────────────────────┘
```

### 2. Customer Booking Flow
```
┌─────────────────────────────┐
│  STEP 1: Search Page        │
├─────────────────────────────┤
│ • Select From Location      │
│ • Select To Location        │
│ • Select Travel Date        │
│ • Click Search              │
└────────┬────────────────────┘
         │
    Store in SessionStorage: searchCriteria
         │
    ┌────▼─────────────────────────┐
    │  STEP 2: Bus Selection        │
    ├────────────────────────────── │
    │ • Load available buses        │
    │ • Display bus cards           │
    │ • Click Select Bus            │
    └────────┬─────────────────────┘
             │
        Store in SessionStorage: selectedBus
             │
        ┌────▼──────────────────────┐
        │ STEP 3: Seat Selection     │
        ├────────────────────────────┤
        │ • Display seat map         │
        │ • Select seats             │
        │ • View total price         │
        │ • Click Proceed            │
        └────────┬───────────────────┘
                 │
            Store in SessionStorage: selectedSeats
                 │
            ┌────▼─────────────────────┐
            │ STEP 4: Booking Form      │
            ├────────────────────────── │
            │ • Enter passenger details │
            │ • Review trip details     │
            │ • Accept terms            │
            │ • Click Confirm Booking   │
            └────────┬──────────────────┘
                     │
                ┌────▼─────────────────────┐
                │ API: /AddBooking (POST)  │
                │ Send booking data        │
                └────────┬──────────────────┘
                         │
                    ┌────▼────────────────┐
                    │ Success Response    │
                    │ Booking ID Created  │
                    └────────┬────────────┘
                             │
                    ┌────────▼──────────┐
                    │ Confirmation Page │
                    │ • Show Booking ID  │
                    │ • Show Details     │
                    │ • Success Message  │
                    └───────────────────┘
```

---

## Component Hierarchy

```
App (Root)
│
└── Layout Component
    │
    ├── Navbar
    │   ├── Admin Menu
    │   │   ├── Vendor Management
    │   │   ├── Location Management
    │   │   ├── Bus Schedule Management
    │   │   └── Booking Management
    │   │
    │   └── Website Menu
    │       └── Search Buses
    │
    └── Router Outlet
        │
        ├── Home Component
        │
        ├── Admin Routes
        │   ├── /admin/vendor → VendorComponent
        │   ├── /admin/location → LocationComponent
        │   ├── /admin/bus-schedule → BusScheduleComponent
        │   └── /admin/booking → BookingAdminComponent
        │
        └── Website Routes
            ├── /website/search → SearchComponent
            ├── /website/bus-selection → BusSelectionComponent
            ├── /website/ticket-selection → BusTicketSelectionComponent
            └── /website/book-ticket → BookTicketComponent
```

---

## Service Architecture

```
┌─────────────────────────────────────┐
│   BusBookingService                 │
├─────────────────────────────────────┤
│                                     │
│  Private Properties:                │
│  • apiUrl = API Base URL            │
│  • http: HttpClient                 │
│                                     │
├─────────────────────────────────────┤
│  Location Methods:                  │
│  • getLocations()                   │
│  • addLocation()                    │
│  • updateLocation()                 │
│  • deleteLocation()                 │
│                                     │
│  Vendor Methods:                    │
│  • getVendors()                     │
│  • addVendor()                      │
│  • updateVendor()                   │
│  • deleteVendor()                   │
│                                     │
│  Bus Schedule Methods:              │
│  • getBusSchedules()                │
│  • searchBusSchedules()             │
│  • addBusSchedule()                 │
│  • updateBusSchedule()              │
│  • deleteBusSchedule()              │
│                                     │
│  Booking Methods:                   │
│  • getBookings()                    │
│  • addBooking()                     │
│  • updateBooking()                  │
│  • deleteBooking()                  │
│                                     │
└─────────────────────────────────────┘
         │
         │ Injects HttpClient
         │
    ┌────▼─────────────┐
    │   HttpClient    │
    │ (Angular)       │
    │                 │
    ├─ GET /...       │
    ├─ POST /...      │
    ├─ PUT /...       │
    └─ DELETE /...    │
```

---

## Data Models Relationship

```
┌──────────────┐
│  Vendor      │
├──────────────┤
│ VendorId (PK)│
│ VendorName   │
│ Email        │
│ PhoneNumber  │
│ Address      │
└──────────────┘
       │
       │ (1 Vendor : Many Schedules)
       │
    ┌──▼──────────────────────────┐
    │  BusSchedule                │
    ├─────────────────────────────┤
    │ ScheduleId (PK)             │
    │ BusName                     │
    │ VendorId (FK)────────────┐  │
    │ FromLocationId (FK)──────┼──┼──┐
    │ ToLocationId (FK)────────┼──┼──┤
    │ DepartureTime            │  │  │
    │ ArrivalTime              │  │  │
    │ TotalSeats               │  │  │
    │ AvailableSeats           │  │  │
    │ Price                    │  │  │
    │ BusType                  │  │  │
    └──┬───────────────────────┘  │  │
       │                          │  │
       │ (1 Schedule : Many        │  │
       │  Bookings)               │  │
       │                          │  │
    ┌──▼────────────────────────┐ │  │
    │  Booking                  │ │  │
    ├───────────────────────────┤ │  │
    │ BookingId (PK)            │ │  │
    │ ScheduleId (FK)───────────┘ │  │
    │ PassengerName               │  │
    │ PassengerEmail              │  │
    │ PassengerPhone              │  │
    │ NumberOfSeats               │  │
    │ TotalPrice                  │  │
    │ BookingStatus               │  │
    └────────────────────────────┘  │
                                    │
        ┌──────────────────────────┐ │
        │  Location                │ │
        ├───────────────────────────┼─┘
        │ LocationId (PK)          │
        │ LocationName             │
        │ Address                  │
        └──────────────────────────┘
        │
        └─ (Locations used by BusSchedule routes)
           FromLocationId → LocationId
           ToLocationId → LocationId
```

---

## State Management (SessionStorage)

```
During Booking Flow:

Step 1: Search
    SessionStorage: {
        searchCriteria: {
            fromLocationId: number,
            toLocationId: number,
            travelDate: string
        }
    }

Step 2: Bus Selection
    SessionStorage: {
        searchCriteria: {...},
        selectedBus: {
            ScheduleId: number,
            BusName: string,
            Price: number,
            DepartureTime: string,
            ...
        }
    }

Step 3: Seat Selection
    SessionStorage: {
        searchCriteria: {...},
        selectedBus: {...},
        selectedSeats: {
            seats: number[],
            totalPrice: number,
            numberOfSeats: number
        }
    }

Step 4: Booking
    Clear all after successful booking
```

---

## API Request/Response Flow

```
COMPONENT
    │
    ├─ User Action (click, form submit)
    │
    ▼
SERVICE (BusBookingService)
    │
    ├─ Prepare request parameters
    ├─ Call HttpClient method
    │
    ▼
HTTP CLIENT
    │
    ├─ Create HTTP request
    ├─ Add headers if needed
    │
    ▼
NETWORK
    │
    ├─ Send to API Server
    │  https://projectapi.gerasim.in/api/BusBooking
    │
    ▼
RESPONSE
    │
    ├─ Success (200, 201)
    │   ├─ Return Observable<data>
    │   └─ Component subscribes
    │
    ├─ Error (400, 404, 500)
    │   ├─ Error handler triggered
    │   └─ Component shows error message
    │
    ▼
COMPONENT RECEIVES RESPONSE
    │
    ├─ Subscribe to Observable
    ├─ Update component state
    ├─ Reload data or show confirmation
    │
    ▼
UI UPDATES
    │
    └─ User sees result (success/error)
```

---

## Routing Flow

```
User Click
    │
    ▼
Router Guard (if any)
    │
    ▼
Route Matching
    │
    ├─ "/" → Home Component
    │
    ├─ "/admin/vendor" → Vendor Component
    ├─ "/admin/location" → Location Component
    ├─ "/admin/bus-schedule" → Bus Schedule Component
    ├─ "/admin/booking" → Booking Component
    │
    ├─ "/website/search" → Search Component
    ├─ "/website/bus-selection" → Bus Selection Component
    ├─ "/website/ticket-selection" → Ticket Selection Component
    ├─ "/website/book-ticket" → Book Ticket Component
    │
    ▼
Component Loaded
    │
    ├─ ngOnInit() called
    ├─ Load necessary data
    │
    ▼
Template Rendered
    │
    └─ Display to user
```

---

## File Dependencies Map

```
app.ts (Root)
    ├─ app.routes.ts (All routes)
    │   └─ All components
    │
    └─ app.config.ts (Configuration)
        ├─ provideRouter
        ├─ provideHttpClient
        └─ Other providers

Components (All)
    ├─ BusBookingService
    │   └─ HttpClient
    │
    ├─ Models (Interfaces)
    │
    └─ Templates & Styles

Models
    ├─ Used by Service
    ├─ Used by Components
    └─ Used by API communication
```

---

This architecture ensures:
✅ Clean separation of concerns
✅ Reusable components
✅ Scalable structure
✅ Easy maintenance
✅ Efficient data flow
✅ Proper API integration
