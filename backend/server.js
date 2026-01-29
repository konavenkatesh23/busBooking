const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const mysql = require('mysql2/promise');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());

// MySQL Connection Pool
const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Helper function for database queries
async function query(sql, values) {
  const connection = await pool.getConnection();
  try {
    const [results] = await connection.execute(sql, values);
    return results;
  } finally {
    connection.release();
  }
}

// ============== LOCATION ENDPOINTS ==============

// Get all locations
app.get('/api/BusBooking/GetAllLocation', async (req, res) => {
  res.json({ data: locations });
});

// Add location
app.post('/api/BusBooking/AddLocation', async (req, res) => {
  const { LocationName } = req.body;
  const newLocation = { LocationId: nextLocationId++, LocationName };
  locations.push(newLocation);
  res.json({ data: newLocation, message: 'Location added successfully' });
});

// Update location
app.put('/api/BusBooking/UpdateLocation', async (req, res) => {
  try {
    const { LocationId, LocationName } = req.body;
    await query('UPDATE locations SET location_name = ? WHERE location_id = ?', [LocationName, LocationId]);
    res.json({ message: 'Location updated successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete location
app.delete('/api/BusBooking/DeleteLocationById', async (req, res) => {
  try {
    const { id } = req.query;
    await query('DELETE FROM locations WHERE location_id = ?', [id]);
    res.json({ message: 'Location deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ============== VENDOR ENDPOINTS ==============

// Get all vendors
app.get('/api/BusBooking/GetAllVendor', async (req, res) => {
  try {
    const results = await query(
      'SELECT vendor_id as VendorId, vendor_name as VendorName, contact_person as ContactPerson, phone as Phone, email as Email, address as Address FROM vendors'
    );
    res.json({ data: results });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Add vendor
app.post('/api/BusBooking/AddVendor', async (req, res) => {
  try {
    const { VendorName, ContactPerson, Phone, Email, Address } = req.body;
    await query(
      'INSERT INTO vendors (vendor_name, contact_person, phone, email, address) VALUES (?, ?, ?, ?, ?)',
      [VendorName, ContactPerson, Phone, Email, Address]
    );
    res.json({ message: 'Vendor added successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update vendor
app.put('/api/BusBooking/UpdateVendor', async (req, res) => {
  try {
    const { VendorId, VendorName, ContactPerson, Phone, Email, Address } = req.body;
    await query(
      'UPDATE vendors SET vendor_name = ?, contact_person = ?, phone = ?, email = ?, address = ? WHERE vendor_id = ?',
      [VendorName, ContactPerson, Phone, Email, Address, VendorId]
    );
    res.json({ message: 'Vendor updated successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete vendor
app.delete('/api/BusBooking/DeleteVendorById', async (req, res) => {
  try {
    const { id } = req.query;
    await query('DELETE FROM vendors WHERE vendor_id = ?', [id]);
    res.json({ message: 'Vendor deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ============== BUS SCHEDULE ENDPOINTS ==============

// Get all bus schedules
app.get('/api/BusBooking/GetAllBusSchedules', async (req, res) => {
  try {
    const results = await query(
      `SELECT 
        schedule_id as ScheduleId, 
        bus_name as BusName, 
        vendor_id as VendorId, 
        (SELECT vendor_name FROM vendors WHERE vendor_id = bus_schedules.vendor_id) as VendorName,
        from_location_id as FromLocationId, 
        to_location_id as ToLocationId, 
        departure_time as DepartureTime, 
        arrival_time as ArrivalTime, 
        total_seats as TotalSeats, 
        available_seats as AvailableSeats, 
        price as Price, 
        bus_type as BusType 
      FROM bus_schedules`
    );
    res.json({ data: results });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Search bus schedules
app.get('/api/BusBooking/SearchBus', async (req, res) => {
  try {
    const { fromLocationId, toLocationId, travelDate } = req.query;
    const results = await query(
      `SELECT 
        schedule_id as ScheduleId, 
        bus_name as BusName, 
        vendor_id as VendorId,
        (SELECT vendor_name FROM vendors WHERE vendor_id = bus_schedules.vendor_id) as VendorName,
        from_location_id as FromLocationId, 
        to_location_id as ToLocationId, 
        departure_time as DepartureTime, 
        arrival_time as ArrivalTime, 
        total_seats as TotalSeats, 
        available_seats as AvailableSeats, 
        price as Price, 
        bus_type as BusType 
      FROM bus_schedules 
      WHERE from_location_id = ? AND to_location_id = ? AND available_seats > 0`,
      [fromLocationId, toLocationId]
    );
    res.json({ data: results });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Add bus schedule
app.post('/api/BusBooking/AddBusSchedule', async (req, res) => {
  try {
    const { BusName, VendorId, FromLocationId, ToLocationId, DepartureTime, ArrivalTime, TotalSeats, AvailableSeats, Price, BusType } = req.body;
    await query(
      'INSERT INTO bus_schedules (bus_name, vendor_id, from_location_id, to_location_id, departure_time, arrival_time, total_seats, available_seats, price, bus_type) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [BusName, VendorId, FromLocationId, ToLocationId, DepartureTime, ArrivalTime, TotalSeats, AvailableSeats, Price, BusType]
    );
    res.json({ message: 'Bus schedule added successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update bus schedule
app.put('/api/BusBooking/UpdateBusSchedule', async (req, res) => {
  try {
    const { ScheduleId, BusName, VendorId, FromLocationId, ToLocationId, DepartureTime, ArrivalTime, TotalSeats, AvailableSeats, Price, BusType } = req.body;
    await query(
      'UPDATE bus_schedules SET bus_name = ?, vendor_id = ?, from_location_id = ?, to_location_id = ?, departure_time = ?, arrival_time = ?, total_seats = ?, available_seats = ?, price = ?, bus_type = ? WHERE schedule_id = ?',
      [BusName, VendorId, FromLocationId, ToLocationId, DepartureTime, ArrivalTime, TotalSeats, AvailableSeats, Price, BusType, ScheduleId]
    );
    res.json({ message: 'Bus schedule updated successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete bus schedule
app.delete('/api/BusBooking/DeleteBusScheduleById', async (req, res) => {
  try {
    const { id } = req.query;
    await query('DELETE FROM bus_schedules WHERE schedule_id = ?', [id]);
    res.json({ message: 'Bus schedule deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ============== BOOKING ENDPOINTS ==============

// Get all bookings
app.get('/api/BusBooking/GetAllBooking', async (req, res) => {
  try {
    const results = await query(
      `SELECT 
        booking_id as BookingId, 
        schedule_id as ScheduleId, 
        passenger_name as PassengerName, 
        email as Email, 
        phone as Phone, 
        seats_booked as SeatsBooked, 
        total_price as TotalPrice, 
        booking_status as BookingStatus,
        created_at as BookingDate 
      FROM bookings`
    );
    res.json({ data: results });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Add booking
app.post('/api/BusBooking/AddBooking', async (req, res) => {
  try {
    const { ScheduleId, PassengerName, Email, Phone, SeatsBooked, TotalPrice, BookingStatus } = req.body;
    
    // Update available seats
    await query(
      'UPDATE bus_schedules SET available_seats = available_seats - ? WHERE schedule_id = ?',
      [SeatsBooked, ScheduleId]
    );
    
    await query(
      'INSERT INTO bookings (schedule_id, passenger_name, email, phone, seats_booked, total_price, booking_status) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [ScheduleId, PassengerName, Email, Phone, SeatsBooked, TotalPrice, BookingStatus || 'Pending']
    );
    res.json({ message: 'Booking created successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update booking
app.put('/api/BusBooking/UpdateBooking', async (req, res) => {
  try {
    const { BookingId, BookingStatus } = req.body;
    await query(
      'UPDATE bookings SET booking_status = ? WHERE booking_id = ?',
      [BookingStatus, BookingId]
    );
    res.json({ message: 'Booking updated successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete booking
app.delete('/api/BusBooking/DeleteBookingById', async (req, res) => {
  try {
    const { id } = req.query;
    await query('DELETE FROM bookings WHERE booking_id = ?', [id]);
    res.json({ message: 'Booking deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'Backend server is running' });
});

// Start server
const PORT = process.env.API_PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
