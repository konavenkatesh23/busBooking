// Bus Booking Backend - In-Memory Data Storage
// No database required - perfect for testing and demos

const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// In-Memory Data
let locations = [
  { LocationId: 1, LocationName: 'Mumbai' },
  { LocationId: 2, LocationName: 'Pune' },
  { LocationId: 3, LocationName: 'Bangalore' },
  { LocationId: 4, LocationName: 'Hyderabad' },
  { LocationId: 5, LocationName: 'Chennai' },
  { LocationId: 6, LocationName: 'Delhi' },
  { LocationId: 7, LocationName: 'Goa' },
  { LocationId: 8, LocationName: 'Ahmedabad' },
  { LocationId: 9, LocationName: 'Bhimavaram' },
  { LocationId: 10, LocationName: 'Vishakapatanam' }
];

let vendors = [
  { VendorId: 1, VendorName: 'RedBus Travels', ContactPerson: 'Raj', Phone: '9876543210', Email: 'redbus@travels.com' },
  { VendorId: 2, VendorName: 'VRL Travels', ContactPerson: 'Priya', Phone: '9876543211', Email: 'vrl@travels.com' },
  { VendorId: 3, VendorName: 'Orange Travels', ContactPerson: 'Amit', Phone: '9876543212', Email: 'orange@travels.com' },
  { VendorId: 4, VendorName: 'SRS Travels', ContactPerson: 'Vikram', Phone: '9876543213', Email: 'srs@travels.com' },
  { VendorId: 5, VendorName: 'Sharma Travels', ContactPerson: 'Sharma', Phone: '9876543214', Email: 'sharma@travels.com' },
  { VendorId: 6, VendorName: 'King RoadLines', ContactPerson: 'King', Phone: '9876543215', Email: 'king@roadlines.com' }
];

let busSchedules = [
  { ScheduleId: 1, BusName: 'Mumbai-Pune Express', VendorId: 1, VendorName: 'RedBus Travels', FromLocationId: 1, ToLocationId: 2, DepartureTime: '06:00', ArrivalTime: '09:30', TotalSeats: 45, AvailableSeats: 45, Price: 450, BusType: 'AC' },
  { ScheduleId: 2, BusName: 'Kona Express', VendorId: 6, VendorName: 'King RoadLines', FromLocationId: 9, ToLocationId: 8, DepartureTime: '08:00', ArrivalTime: '16:00', TotalSeats: 50, AvailableSeats: 50, Price: 500, BusType: 'AC' }
];

let bookings = [];
let nextLocationId = 11;
let nextVendorId = 7;
let nextScheduleId = 3;
let nextBookingId = 1;

// LOCATIONS
app.get('/api/BusBooking/GetAllLocation', (req, res) => res.json({ data: locations }));
app.post('/api/BusBooking/AddLocation', (req, res) => {
  const { LocationName } = req.body;
  const newLoc = { LocationId: nextLocationId++, LocationName };
  locations.push(newLoc);
  res.json({ data: newLoc });
});
app.put('/api/BusBooking/UpdateLocation', (req, res) => {
  const { LocationId, LocationName } = req.body;
  const loc = locations.find(l => l.LocationId === LocationId);
  if (loc) loc.LocationName = LocationName;
  res.json({ message: 'Updated' });
});
app.delete('/api/BusBooking/DeleteLocationById', (req, res) => {
  locations = locations.filter(l => l.LocationId !== parseInt(req.query.id));
  res.json({ message: 'Deleted' });
});

// VENDORS
app.get('/api/BusBooking/GetAllVendor', (req, res) => res.json({ data: vendors }));
app.post('/api/BusBooking/AddVendor', (req, res) => {
  const { VendorName, ContactPerson, Phone, Email, Address } = req.body;
  const newVendor = { VendorId: nextVendorId++, VendorName, ContactPerson, Phone, Email, Address };
  vendors.push(newVendor);
  res.json({ data: newVendor });
});
app.put('/api/BusBooking/UpdateVendor', (req, res) => {
  const { VendorId, VendorName, ContactPerson, Phone, Email, Address } = req.body;
  const vendor = vendors.find(v => v.VendorId === VendorId);
  if (vendor) {
    vendor.VendorName = VendorName;
    vendor.ContactPerson = ContactPerson;
    vendor.Phone = Phone;
    vendor.Email = Email;
    vendor.Address = Address;
  }
  res.json({ message: 'Updated' });
});
app.delete('/api/BusBooking/DeleteVendorById', (req, res) => {
  vendors = vendors.filter(v => v.VendorId !== parseInt(req.query.id));
  res.json({ message: 'Deleted' });
});

// BUS SCHEDULES
app.get('/api/BusBooking/GetAllBusSchedules', (req, res) => res.json({ data: busSchedules }));
app.get('/api/BusBooking/SearchBus', (req, res) => {
  const { fromLocationId, toLocationId } = req.query;
  const results = busSchedules.filter(s => 
    s.FromLocationId === parseInt(fromLocationId) && s.ToLocationId === parseInt(toLocationId)
  );
  res.json({ data: results });
});
app.post('/api/BusBooking/AddBusSchedule', (req, res) => {
  const { BusName, VendorId, FromLocationId, ToLocationId, DepartureTime, ArrivalTime, TotalSeats, AvailableSeats, Price, BusType } = req.body;
  const vendorName = vendors.find(v => v.VendorId === VendorId)?.VendorName || 'Unknown';
  const newSchedule = {
    ScheduleId: nextScheduleId++,
    BusName, VendorId, VendorName: vendorName, FromLocationId, ToLocationId,
    DepartureTime, ArrivalTime, TotalSeats, AvailableSeats, Price, BusType
  };
  busSchedules.push(newSchedule);
  res.json({ data: newSchedule });
});
app.put('/api/BusBooking/UpdateBusSchedule', (req, res) => {
  const { ScheduleId, BusName, VendorId, FromLocationId, ToLocationId, DepartureTime, ArrivalTime, TotalSeats, AvailableSeats, Price, BusType } = req.body;
  const schedule = busSchedules.find(s => s.ScheduleId === ScheduleId);
  if (schedule) {
    schedule.BusName = BusName;
    schedule.VendorId = VendorId;
    schedule.VendorName = vendors.find(v => v.VendorId === VendorId)?.VendorName || 'Unknown';
    schedule.FromLocationId = FromLocationId;
    schedule.ToLocationId = ToLocationId;
    schedule.DepartureTime = DepartureTime;
    schedule.ArrivalTime = ArrivalTime;
    schedule.TotalSeats = TotalSeats;
    schedule.AvailableSeats = AvailableSeats;
    schedule.Price = Price;
    schedule.BusType = BusType;
  }
  res.json({ message: 'Updated' });
});
app.delete('/api/BusBooking/DeleteBusScheduleById', (req, res) => {
  busSchedules = busSchedules.filter(s => s.ScheduleId !== parseInt(req.query.id));
  res.json({ message: 'Deleted' });
});

// BOOKINGS
app.get('/api/BusBooking/GetAllBooking', (req, res) => res.json({ data: bookings }));
app.post('/api/BusBooking/AddBooking', (req, res) => {
  const { ScheduleId, PassengerName, Email, Phone, SeatsBooked, TotalPrice, BookingStatus } = req.body;
  const newBooking = { BookingId: nextBookingId++, ScheduleId, PassengerName, Email, Phone, SeatsBooked, TotalPrice, BookingStatus: BookingStatus || 'Pending' };
  bookings.push(newBooking);
  const schedule = busSchedules.find(s => s.ScheduleId === ScheduleId);
  if (schedule) schedule.AvailableSeats -= SeatsBooked;
  res.json({ data: newBooking });
});
app.put('/api/BusBooking/UpdateBooking', (req, res) => {
  const { BookingId, BookingStatus } = req.body;
  const booking = bookings.find(b => b.BookingId === BookingId);
  if (booking) booking.BookingStatus = BookingStatus;
  res.json({ message: 'Updated' });
});
app.delete('/api/BusBooking/DeleteBookingById', (req, res) => {
  bookings = bookings.filter(b => b.BookingId !== parseInt(req.query.id));
  res.json({ message: 'Deleted' });
});

// PAYMENTS
let payments = [];
let nextPaymentId = 10000;

app.post('/api/Payment/CreatePayment', (req, res) => {
  const { BookingId, Amount } = req.body;
  const paymentId = `PAY${nextPaymentId++}`;
  const payment = {
    PaymentId: paymentId,
    BookingId,
    Amount,
    UPIId: '8977172004@ibl',
    PaymentStatus: 'Pending',
    PaymentMethod: 'UPI',
    CreatedAt: new Date()
  };
  payments.push(payment);
  res.json({ data: payment });
});

app.post('/api/Payment/VerifyPayment', (req, res) => {
  const { PaymentId, TransactionId } = req.body;
  const payment = payments.find(p => p.PaymentId === PaymentId);
  if (payment) {
    // Simulate payment verification (90% success rate)
    const isSuccess = Math.random() > 0.1;
    payment.PaymentStatus = isSuccess ? 'Completed' : 'Failed';
    payment.TransactionId = TransactionId;
    payment.TransactionTime = new Date();
    res.json({ success: isSuccess, data: payment });
  } else {
    res.json({ success: false, message: 'Payment not found' });
  }
});

app.get('/api/Payment/GetPayment/:paymentId', (req, res) => {
  const payment = payments.find(p => p.PaymentId === req.params.paymentId);
  res.json({ data: payment || null });
});

app.get('/health', (req, res) => res.json({ status: 'Backend server is running' }));

const PORT = process.env.API_PORT || 3000;
app.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`));
